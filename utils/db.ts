import { POIS, ROUTES } from '../constants';
import { POI, Route } from '../types';

/**
 * "Razor Strategy" Database
 * Uses LocalStorage for persistence and constants.ts as the default seed.
 * Eliminates PouchDB complexity and "e.on is not a function" errors.
 */

const DB_KEY = 'DONGLI_DATA_V1';
const CONFIG_KEY = 'DONGLI_CONFIG_V1';

interface DBData {
    pois: Record<string, POI>;
    routes: Route[];
}

interface SystemConfig {
    zhipu_key?: string;
    amap_key?: string;
}

// --- Core Data Operations ---

const loadData = (): DBData => {
    const stored = localStorage.getItem(DB_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    // Fallback to seed data
    return {
        pois: { ...POIS }, // Clone to avoid mutating constant
        routes: [...ROUTES]
    };
};

const saveData = (data: DBData) => {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
};

// --- POI Operations ---

export const getAllPOIs = (): POI[] => {
    const data = loadData();
    return Object.values(data.pois);
};

export const getPOIById = (id: string): POI | null => {
    const data = loadData();
    return data.pois[id] || null;
};

export const savePOI = (poi: POI) => {
    const data = loadData();
    data.pois[poi.id] = poi;
    saveData(data);
};

// --- Route Operations ---

export const getAllRoutes = (): Route[] => {
    const data = loadData();
    return data.routes;
};

export const saveRoute = (updatedRoute: Route) => {
    const data = loadData();
    const index = data.routes.findIndex(r => r.id === updatedRoute.id);
    if (index !== -1) {
        data.routes[index] = updatedRoute;
    } else {
        data.routes.push(updatedRoute);
    }
    saveData(data);
};

// --- Configuration Operations ---

export const getSystemConfig = (): SystemConfig => {
    const stored = localStorage.getItem(CONFIG_KEY);
    return stored ? JSON.parse(stored) : {};
};

export const saveSystemConfig = (config: SystemConfig) => {
    const current = getSystemConfig();
    localStorage.setItem(CONFIG_KEY, JSON.stringify({ ...current, ...config }));
};

// --- Utils ---

export const updatePOICoordinates = (id: string, coords: [number, number]) => {
    const poi = getPOIById(id);
    if (poi) {
        poi.coords = coords;
        savePOI(poi);
        console.log(`Updated coordinates for ${poi.name} to`, coords);
    }
};

// Helper to reset to defaults if things get messy
export const resetDatabase = () => {
    localStorage.removeItem(DB_KEY);
    window.location.reload();
};