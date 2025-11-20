import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllRoutes, getPOIById } from '../utils/db';
import { Route } from '../types';
import { ChevronDownIcon, ChevronRightIcon } from '../components/icons';

const routeTags: { [key: string]: { bg: string, text: string, label: string } } = {
    'route_red': { bg: 'bg-red-100 dark:bg-red-900/50', text: 'text-red-800 dark:text-red-300', label: '历史文化' },
    'route_ecology': { bg: 'bg-green-100 dark:bg-green-900/50', text: 'text-green-800 dark:text-green-300', label: '自然风景' },
    'route_food': { bg: 'bg-yellow-100 dark:bg-yellow-900/50', text: 'text-yellow-800 dark:text-yellow-300', label: '美食文化' },
};

const RouteCard: React.FC<{ route: Route }> = ({ route }) => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const tag = routeTags[route.type] || { bg: 'bg-gray-100', text: 'text-gray-800', label: '综合' };
    // Dynamic fetch of related POIs
    const pois = route.related_pois.map(id => getPOIById(id)).filter((p): p is NonNullable<typeof p> => !!p);

    return (
        <motion.div
            layout
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden mb-4"
        >
            <button
                className="relative h-40 w-full text-left"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-controls={`route-details-${route.id}`}
            >
                <img src={route.images[0]} alt={route.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4">
                    <h2 className="text-xl font-bold text-white">{route.name}</h2>
                    <p className="text-sm text-gray-200">{route.desc}</p>
                </div>
                <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${tag.bg} ${tag.text}`}>
                        {tag.label}
                    </span>
                </div>
                 <motion.div
                    className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-1"
                >
                    <ChevronDownIcon className={`w-6 h-6 text-white transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </motion.div>
            </button>
            
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id={`route-details-${route.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="p-4 bg-gray-50 dark:bg-gray-800/50"
                    >
                        {pois.map((poi, index) => (
                             <motion.div
                                key={poi.id}
                                role="button"
                                tabIndex={0}
                                className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-500 rounded"
                                onClick={() => navigate(`/attraction/${poi.id}`)}
                                onKeyPress={(e) => e.key === 'Enter' && navigate(`/attraction/${poi.id}`)}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0, transition: { delay: index * 0.05 } }}
                            >
                                <div>
                                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">{poi.name}</h4>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{poi.desc.substring(0, 30)}...</p>
                                </div>
                                <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                            </motion.div>
                        ))}
                         <p className="text-center text-xs text-gray-400 dark:text-gray-500 pt-3">{pois.length} 个景点</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const AttractionsScreen: React.FC = () => {
    // Use DB data
    const routes = getAllRoutes();

    return (
        <div className="p-4 bg-gray-50 dark:bg-gray-900 min-h-full">
            <header className="mb-6">
                <p className="text-sm text-gray-500">东里村智能体</p>
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">东里村 导览</h1>
                <p className="text-gray-600 dark:text-gray-300 mt-1">追忆革命静静岁月 · 探寻自然与人文之美</p>
            </header>
            
            <div>
                {routes.map(route => (
                    <RouteCard key={route.id} route={route} />
                ))}
            </div>
        </div>
    );
};

export default AttractionsScreen;