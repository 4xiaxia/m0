import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getPOIById } from '../utils/db';
import { ChatMessage, POI } from '../types';
import { ArrowLeftIcon, CameraIcon, GuideIcon, RouteIcon, MicrophoneIcon, SendIcon, SparklesIcon } from '../components/icons';
import ChatBubble from '../components/ChatBubble';
import LoadingSpinner from '../components/LoadingSpinner';
import { ActionButton } from '../components/ActionButton';
import { getChatResponse } from '../services/aiService';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';

const AIChatModal: React.FC<{ poi: POI, onClose: () => void }> = ({ poi, onClose }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            role: 'model',
            text: `你好！我是你的专属AI讲解官。关于“${poi.name}”，你有什么想问的吗？`,
        },
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);
    const { text, isListening, startListening, stopListening, hasRecognitionSupport } = useSpeechRecognition();

    useEffect(() => {
        if (text) setInput(text);
    }, [text]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async () => {
        if (!input.trim() || isLoading) return;
        setIsLoading(true);

        const userMessage: ChatMessage = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');

        try {
            const responseText = await getChatResponse(`关于${poi.name}, ${input}`, messages);
            const modelMessage: ChatMessage = { role: 'model', text: responseText };
            setMessages((prev) => [...prev, modelMessage]);
        } catch (error) {
            const errorMessage: ChatMessage = { role: 'model', text: '抱歉，我遇到了一些问题，请稍后再试。' };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ duration: 0.5, type: "spring" }}
            className="absolute inset-0 bg-white dark:bg-gray-900 z-50 flex flex-col"
        >
            <header className="flex items-center justify-between p-4 border-b dark:border-gray-700">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center">
                        <SparklesIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h2 className="font-bold text-lg">AI 讲解官</h2>
                        <p className="text-xs text-gray-500 dark:text-gray-400">正在讲解: {poi.name}</p>
                    </div>
                </div>
                <button onClick={onClose} className="text-gray-500 dark:text-gray-400 text-3xl leading-none" aria-label="关闭聊天">&times;</button>
            </header>
            <div className="flex-1 overflow-y-auto p-4">
                {messages.map((msg, index) => <ChatBubble key={index} message={msg} />)}
                {isLoading && <ChatBubble message={{role: 'model', text: '正在思考中...'}}/>}
                <div ref={chatEndRef} />
            </div>
            <div className="p-4 bg-white dark:bg-gray-800 border-t dark:border-gray-700">
                <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-full p-2">
                    <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder={isListening ? "正在聆听..." : "问我任何问题..."}
                        className="flex-1 bg-transparent focus:outline-none px-4 text-sm" disabled={isLoading} />
                    {hasRecognitionSupport && (
                        <button onClick={() => isListening ? stopListening() : startListening()} className={`p-2 rounded-full transition-colors ${isListening ? 'text-red-500 bg-red-100' : 'text-gray-500 hover:text-teal-500'}`} aria-label={isListening ? '停止聆听' : '开始聆听'}>
                            <MicrophoneIcon className="w-6 h-6" />
                        </button>
                    )}
                    <motion.button onClick={handleSendMessage} disabled={!input.trim() || isLoading}
                        className="bg-teal-500 rounded-full w-10 h-10 flex items-center justify-center disabled:bg-gray-400 disabled:cursor-not-allowed" whileTap={{ scale: 0.9 }}>
                        {isLoading ? <LoadingSpinner /> : <SendIcon className="w-5 h-5 text-white transform rotate-45" />}
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

const heroImageMap: Record<string, string> = {
    red: 'https://images.unsplash.com/photo-1528366585255-9a3b681425e4?q=80&w=1974&auto=format&fit=crop',
    ecology: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=1974&auto=format&fit=crop',
    folk: 'https://images.unsplash.com/photo-1507048331192-b4812ea15b17?q=80&w=2070&auto=format&fit=crop'
};

const AttractionDetailScreen: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    // Fetch from DB
    const poi = id ? getPOIById(id) : null;
    const [isChatOpen, setIsChatOpen] = useState(false);

    if (!poi) {
        return <div className="p-4 text-center">景点未找到。 <button onClick={() => navigate('/')} className="text-teal-500">返回首页</button></div>;
    }

    const heroImage = (poi.images && poi.images.length > 0) ? poi.images[0] : (heroImageMap[poi.type] || heroImageMap.folk);

    return (
        <div className="relative min-h-full bg-gray-50 dark:bg-gray-800">
             <div className="h-64 md:h-80 w-full relative">
                <img src={heroImage} alt={poi.name} className="w-full h-full object-cover"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <button onClick={() => navigate(-1)} className="absolute top-4 left-4 bg-black/30 backdrop-blur-sm rounded-full p-2 text-white transition-opacity hover:opacity-80" aria-label="返回">
                    <ArrowLeftIcon className="w-6 h-6" />
                </button>
            </div>

            <div className="p-5 transform -translate-y-8">
                <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-5">
                    <div className="flex justify-between items-start">
                        <div>
                             <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{poi.name}</h1>
                             <p className="text-sm text-gray-500 dark:text-gray-400">{poi.location} · 约 {poi.duration} 游览</p>
                        </div>
                        <button className="text-teal-500 font-semibold text-sm whitespace-nowrap">下一个景点</button>
                    </div>

                    <div className="my-6">
                        <h2 className="font-semibold mb-2 dark:text-gray-200">景点介绍</h2>
                        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{poi.desc}</p>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3 text-center mb-6">
                        <ActionButton 
                            icon={GuideIcon} 
                            label="语音问答" 
                            onClick={() => setIsChatOpen(true)}
                            colorClasses={{ bg: 'bg-teal-50 dark:bg-teal-900/50', text: 'text-teal-600 dark:text-teal-300', icon: 'text-teal-500'}}
                        />
                         <ActionButton 
                            icon={CameraIcon} 
                            label="拍照讲解" 
                            colorClasses={{ bg: 'bg-blue-50 dark:bg-blue-900/50', text: 'text-blue-600 dark:text-blue-300', icon: 'text-blue-500'}}
                        />
                         <ActionButton 
                            icon={RouteIcon} 
                            label="路线导航" 
                            colorClasses={{ bg: 'bg-indigo-50 dark:bg-indigo-900/50', text: 'text-indigo-600 dark:text-indigo-300', icon: 'text-indigo-500'}}
                        />
                    </div>

                    <div>
                        <h2 className="font-semibold mb-3 dark:text-gray-200">景点故事</h2>
                        <div className="flex flex-wrap gap-2">
                           {[...poi.related_knowledge, ...poi.recognizable.slice(0, 2)].map(tag => (
                               <span key={tag} className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full">{tag}</span>
                           ))}
                        </div>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isChatOpen && <AIChatModal poi={poi} onClose={() => setIsChatOpen(false)} />}
            </AnimatePresence>
        </div>
    );
};

export default AttractionDetailScreen;