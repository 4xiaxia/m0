import React from 'react';
import { motion } from 'framer-motion';
import { UserIcon, SparklesIcon } from './icons';
import { ChatMessage } from '../types';

interface ChatBubbleProps {
    message: ChatMessage;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
    const isUser = message.role === 'user';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex items-start gap-3 my-4 ${isUser ? 'justify-end' : 'justify-start'}`}
        >
            {!isUser && (
                <div className="w-8 h-8 rounded-full bg-teal-500 flex-shrink-0 flex items-center justify-center">
                    <SparklesIcon className="w-5 h-5 text-white" />
                </div>
            )}
            <div
                className={`flex flex-col max-w-xs md:max-w-md lg:max-w-lg rounded-2xl p-4 ${
                    isUser
                        ? 'bg-teal-500 text-white rounded-br-lg'
                        : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-lg'
                }`}
            >
                {message.image && (
                    <img
                        src={message.image}
                        alt="User upload"
                        className="rounded-lg mb-2 max-h-48 w-auto"
                    />
                )}
                <p className="text-sm break-words">{message.text}</p>
            </div>
            {isUser && (
                <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600 flex-shrink-0 flex items-center justify-center">
                    <UserIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </div>
            )}
        </motion.div>
    );
};

export default ChatBubble;