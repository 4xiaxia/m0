import React, { useState, useEffect } from 'react';
import { getAllPOIs, savePOI, getSystemConfig, saveSystemConfig } from '../utils/db';
import { POI } from '../types';

const AdminScreen: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'content' | 'settings'>('content');
    const [pois, setPois] = useState<POI[]>([]);
    const [selectedPoi, setSelectedPoi] = useState<POI | null>(null);
    const [config, setConfig] = useState({ zhipu_key: '' });
    const [toast, setToast] = useState<string | null>(null);

    useEffect(() => {
        setPois(getAllPOIs());
        const sysConfig = getSystemConfig();
        if (sysConfig.zhipu_key) setConfig({ zhipu_key: sysConfig.zhipu_key });
    }, []);

    const showToast = (msg: string) => {
        setToast(msg);
        setTimeout(() => setToast(null), 3000);
    };

    const handleSavePoi = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedPoi) {
            savePOI(selectedPoi);
            setPois(getAllPOIs()); // Refresh list
            showToast('景点更新成功');
        }
    };

    const handleSaveConfig = (e: React.FormEvent) => {
        e.preventDefault();
        saveSystemConfig(config);
        showToast('系统配置已保存');
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
            <header className="mb-8 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">东里村 管理后台</h1>
                <a href="/" className="text-teal-600 hover:underline">返回前台</a>
            </header>

            {/* Toast */}
            {toast && (
                <div className="fixed top-4 right-4 bg-teal-500 text-white px-4 py-2 rounded shadow-lg z-50 animate-bounce">
                    {toast}
                </div>
            )}

            {/* Tabs */}
            <div className="flex space-x-4 mb-6 border-b border-gray-300 dark:border-gray-700">
                <button
                    onClick={() => setActiveTab('content')}
                    className={`pb-2 px-4 font-medium transition-colors ${activeTab === 'content' ? 'border-b-2 border-teal-500 text-teal-600' : 'text-gray-500'}`}
                >
                    内容管理
                </button>
                <button
                    onClick={() => setActiveTab('settings')}
                    className={`pb-2 px-4 font-medium transition-colors ${activeTab === 'settings' ? 'border-b-2 border-teal-500 text-teal-600' : 'text-gray-500'}`}
                >
                    系统设置
                </button>
            </div>

            {/* Content Tab */}
            {activeTab === 'content' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* List */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 h-[80vh] overflow-y-auto">
                        <h2 className="font-semibold mb-4 text-gray-700 dark:text-gray-300">景点列表</h2>
                        <ul>
                            {pois.map(poi => (
                                <li 
                                    key={poi.id}
                                    onClick={() => setSelectedPoi(poi)}
                                    className={`p-3 rounded-lg cursor-pointer mb-2 transition-colors ${selectedPoi?.id === poi.id ? 'bg-teal-50 dark:bg-teal-900/30 border border-teal-200' : 'hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                                >
                                    <div className="font-medium text-gray-800 dark:text-gray-200">{poi.name}</div>
                                    <div className="text-xs text-gray-500">{poi.type}</div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Editor */}
                    <div className="md:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow p-6 h-fit">
                        {selectedPoi ? (
                            <form onSubmit={handleSavePoi} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">景点名称</label>
                                    <input 
                                        type="text" 
                                        value={selectedPoi.name}
                                        onChange={e => setSelectedPoi({...selectedPoi, name: e.target.value})}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 dark:bg-gray-700 dark:border-gray-600 p-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">简短描述</label>
                                    <textarea 
                                        rows={4}
                                        value={selectedPoi.desc}
                                        onChange={e => setSelectedPoi({...selectedPoi, desc: e.target.value})}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 dark:bg-gray-700 dark:border-gray-600 p-2"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">经纬度 (Long, Lat)</label>
                                    <div className="flex space-x-2">
                                        <input 
                                            type="number" 
                                            step="0.0001"
                                            value={selectedPoi.coords[0]}
                                            onChange={e => setSelectedPoi({...selectedPoi, coords: [parseFloat(e.target.value), selectedPoi.coords[1]]})}
                                            className="mt-1 block w-1/2 rounded-md border-gray-300 dark:bg-gray-700 p-2"
                                            placeholder="经度"
                                        />
                                        <input 
                                            type="number" 
                                            step="0.0001"
                                            value={selectedPoi.coords[1]}
                                            onChange={e => setSelectedPoi({...selectedPoi, coords: [selectedPoi.coords[0], parseFloat(e.target.value)]})}
                                            className="mt-1 block w-1/2 rounded-md border-gray-300 dark:bg-gray-700 p-2"
                                            placeholder="纬度"
                                        />
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <button type="submit" className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 w-full">
                                        保存更改
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="h-full flex items-center justify-center text-gray-400">
                                请从左侧选择一个景点进行编辑
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
                <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                    <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">系统配置</h2>
                    <form onSubmit={handleSaveConfig} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                智谱 AI API Key
                            </label>
                            <p className="text-xs text-gray-500 mb-2">用于驱动 B 仔智能导游</p>
                            <input 
                                type="password" 
                                value={config.zhipu_key}
                                onChange={e => setConfig({...config, zhipu_key: e.target.value})}
                                placeholder="sk-..."
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 dark:bg-gray-700 dark:border-gray-600 p-2"
                            />
                        </div>
                        <div className="pt-4 border-t dark:border-gray-700">
                            <button type="submit" className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700">
                                保存配置
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AdminScreen;