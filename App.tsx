import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import AttractionsScreen from './screens/MapScreen';
import ItineraryScreen from './screens/GuideScreen';
import AttractionDetailScreen from './screens/DashboardScreen';
import AdminScreen from './screens/AdminScreen';
import BottomNav from './components/BottomNav';
import { AttractionsIcon, ItineraryIcon } from './components/icons';

const App: React.FC = () => {
    return (
        <HashRouter>
            <Main />
        </HashRouter>
    );
};

const Main: React.FC = () => {
    const location = useLocation();
    
    const navItems = [
        { path: '/', label: '景点', icon: AttractionsIcon },
        { path: '/itinerary', label: '我的行程', icon: ItineraryIcon },
    ];

    // Hide bottom nav on Detail pages AND Admin page
    const shouldHideNav = location.pathname.startsWith('/attraction/') || location.pathname.startsWith('/admin');
    
    const pageVariants = {
        initial: { opacity: 0, x: location.pathname.startsWith('/attraction/') ? 300 : -300 },
        in: { opacity: 1, x: 0 },
        out: { opacity: 0, x: location.pathname.startsWith('/') ? -300 : 300 },
    };

    const pageTransition = {
        type: 'tween' as const,
        ease: 'easeInOut' as const,
        duration: 0.4,
    };

    return (
        <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans h-screen w-screen flex flex-col overflow-hidden">
            <main className="flex-1 overflow-y-auto relative" style={{ paddingBottom: shouldHideNav ? '0' : '4rem' }}>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial="initial"
                        animate="in"
                        exit="out"
                        variants={pageVariants}
                        transition={pageTransition}
                        className="h-full w-full absolute top-0 left-0"
                    >
                        <Routes location={location}>
                            <Route path="/" element={<AttractionsScreen />} />
                            <Route path="/itinerary" element={<ItineraryScreen />} />
                            <Route path="/attraction/:id" element={<AttractionDetailScreen />} />
                            <Route path="/admin" element={<AdminScreen />} />
                        </Routes>
                    </motion.div>
                </AnimatePresence>
            </main>
            {!shouldHideNav && <BottomNav items={navItems} />}
        </div>
    );
}

export default App;