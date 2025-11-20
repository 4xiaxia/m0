import React from 'react';

interface ActionButtonProps {
    icon: React.FC<{ className?: string }>;
    label: string;
    onClick?: () => void;
    colorClasses: {
        bg: string;
        text: string;
        icon: string;
    };
}

export const ActionButton: React.FC<ActionButtonProps> = ({ icon: Icon, label, onClick, colorClasses }) => (
    <button
        onClick={onClick}
        className={`flex flex-col items-center justify-center p-3 rounded-lg transition-colors duration-200 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900 ${colorClasses.bg} ${colorClasses.text}`}
        aria-label={label}
    >
        <Icon className={`w-6 h-6 mb-1 ${colorClasses.icon}`} />
        <span className="text-xs font-medium">{label}</span>
    </button>
);