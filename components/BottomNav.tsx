import React, { type ComponentType } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

interface NavItem {
    path: string;
    label: string;
    icon: ComponentType<{ className?: string }>;
}

interface BottomNavProps {
    items: NavItem[];
}

const BottomNav: React.FC<BottomNavProps> = ({ items }) => {
    return (
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg flex justify-around items-center z-50">
            {items.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    end
                    className={({ isActive }) =>
                        `flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${
                            isActive ? 'text-teal-500' : 'text-gray-500 dark:text-gray-400 hover:text-teal-500 dark:hover:text-teal-400'
                        }`
                    }
                >
                    {({ isActive }) => (
                        <div className="relative flex flex-col items-center">
                            <item.icon className="w-6 h-6 mb-1" />
                            <span className="text-xs font-medium">{item.label}</span>
                            {isActive && (
                                <motion.div
                                    layoutId="underline"
                                    className="absolute -bottom-1 h-0.5 w-4 bg-teal-500 rounded-full"
                                    initial={false}
                                    animate={{ opacity: 1 }}
                                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                />
                            )}
                        </div>
                    )}
                </NavLink>
            ))}
        </nav>
    );
};

export default BottomNav;