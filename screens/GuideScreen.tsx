import React from 'react';
import { GuideIcon } from '../components/icons';

const GuideScreen: React.FC = () => {
    return (
        <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-full pb-24">
            <header className="mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center">
                     <GuideIcon className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white">游客指南</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">出行 · 美食 · 住宿</p>
                </div>
            </header>

            <div className="space-y-6">
                {/* Traffic Section */}
                <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-5">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
                        🚗 交通出行
                    </h2>
                    <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
                        <div>
                            <span className="font-bold text-gray-800 dark:text-gray-200 block">自驾导航</span>
                            导航搜索“永泰县东里村村委会”，村口有免费停车场（约50个车位）。
                        </div>
                        <div>
                            <span className="font-bold text-gray-800 dark:text-gray-200 block">公共交通</span>
                            在县客运站乘坐 <span className="text-teal-600 font-bold">12路</span> 公交车至东里村站下车，首班 7:00，末班 18:00。
                        </div>
                    </div>
                </section>

                {/* Food Section */}
                <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-5">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
                        🍜 特色美食
                    </h2>
                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                        <li className="flex justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
                            <span>东里老鸭汤</span>
                            <span className="text-teal-500 font-medium">¥68/份</span>
                        </li>
                        <li className="flex justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
                            <span>手工红糖年糕</span>
                            <span className="text-teal-500 font-medium">¥15/斤</span>
                        </li>
                        <li className="flex justify-between border-b border-gray-100 dark:border-gray-700 pb-2">
                            <span>清炒高山笋</span>
                            <span className="text-teal-500 font-medium">¥28/份</span>
                        </li>
                    </ul>
                </section>

                {/* Accommodation Section */}
                <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-5">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
                        🏡 住宿推荐
                    </h2>
                     <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
                        <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-gray-800 dark:text-gray-200">古厝民宿</span>
                                <span className="text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded">特色</span>
                            </div>
                            <p className="text-xs">体验百年闽南古民居，提供地道农家早餐。</p>
                            <p className="text-xs mt-1 text-gray-400">📞 0591-8888xxxx</p>
                        </div>
                        <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-gray-800 dark:text-gray-200">溪畔露营地</span>
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">热门</span>
                            </div>
                             <p className="text-xs">提供帐篷租赁和烧烤设备，夜晚可观星。</p>
                             <p className="text-xs mt-1 text-gray-400">📞 0591-9999xxxx</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default GuideScreen;