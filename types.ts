export interface POI {
    id: string;
    name: string;
    local_name: string;
    type: 'red' | 'ecology' | 'folk';
    desc: string;
    location: string;
    images: string[];
    video: string;
    recognizable: string[];
    duration: string;
    open_time: string;
    tips: string;
    related_knowledge: string[];
    related_pois: string[];
    coords: [number, number]; // [longitude, latitude]
}

export interface Route {
    id: string;
    name: string;
    local_name: string;
    type: string;
    desc: string;
    location: string;
    images: string[];
    video: string;
    recognizable: string[];
    duration: string;
    open_time: string;
    tips: string;
    related_knowledge: string[];
    related_pois: string[];
    route_config: {
        type: string;
        difficulty: string;
        target_audience: string[];
        theme?: string;
        highlight?: string;
        service_items: string[];
    }
}

export type ChatMessageRole = 'user' | 'model' | 'system' | 'assistant';

export interface ChatMessage {
    role: ChatMessageRole;
    text: string;
    image?: string; // base64 encoded image
}