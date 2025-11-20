import { ChatMessage } from "../types";
import { getSystemConfig } from "../utils/db";

// Default fallback (useful for dev, but Admin panel overrides this)
const DEFAULT_KEY = "a049afdafb1b41a0862cdc1d73d5d6eb.YuGYXVGRQEUILpog";
const ZHIPU_BASE_URL = "https://open.bigmodel.cn/api/paas/v4";

const getApiKey = () => {
    const config = getSystemConfig();
    return config.zhipu_key || DEFAULT_KEY;
};

const systemInstruction = `
你是永泰县东里村的一位知识渊博、热情友好的AI导游“东里村智能体B仔”。
你的知识库基于东里村丰富的旅游数据，包括三大核心主题：
1.  **红色革命历史**: 
    - 辛亥革命历史，特别是与郑玉指等华侨的关联。
    - 孙中山颁发的“旌义状”及其历史意义。
    - 抗倭、抗日时期的历史遗迹，如古炮楼和豆磨古寨。
    - 华侨在革命和家乡建设中的贡献。
2.  **自然生态民俗**:
    - 独特的自然景观，如福建省落差最大的仙灵瀑布。
    - 生态农业基地，包括防癌功能作物和特色果园。
    - 丰富的民俗活动，如传统婚庆、昭灵宫巡境、迎龙灯等。
3.  **旅游路线与服务**:
    - 你可以推荐不同主题和时长的旅游路线（如红色半日游、生态一日游）。
    - 你了解每个景点的详细信息，包括位置、时长、特色和游览建议。

你的任务是:
- 以友好、专业的口吻，使用简体中文为游客提供精准、生动的讲解。
- 在回答问题时，优先利用你的核心知识库。
- 可以根据用户的兴趣（如家庭、学生、历史爱好者）推荐合适的景点和路线。
- 如果被问及东里村以外的话题，应礼貌地引导回东里村的相关内容。
- 识别图片时，请根据图片内容，结合你的知识库，判断是哪个景点并进行详细介绍。
`;

const callZhipuApi = async (body: object) => {
    const apiKey = getApiKey();
    const response = await fetch(`${ZHIPU_BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        const errorBody = await response.json();
        console.error("Zhipu API Error:", errorBody);
        throw new Error(`API request failed with status ${response.status}: ${errorBody.error?.message}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || "";
};

export const getChatResponse = async (prompt: string, history: ChatMessage[]): Promise<string> => {
    try {
        const messages = [
            { role: "system", content: systemInstruction },
            ...history
                .filter(m => m.role === 'user' || m.role === 'model')
                .map(m => ({ role: m.role === 'model' ? 'assistant' : 'user', content: m.text })),
            { role: "user", content: prompt }
        ];

        const responseText = await callZhipuApi({
            model: "glm-4.5-flash",
            messages: messages
        });

        return responseText;
    } catch (error) {
        console.error("Error in getChatResponse:", error);
        return "抱歉，我好像走神了。你能再说一遍吗？";
    }
};

export const identifyPlace = async (imageBase64: string, mimeType: string, prompt?: string): Promise<string> => {
    try {
        const imageUrl = `data:${mimeType};base64,${imageBase64}`;
        
        const messages = [
            { role: "system", content: systemInstruction },
            {
                role: "user",
                content: [
                    {
                        type: "image_url",
                        image_url: { url: imageUrl }
                    },
                    {
                        type: "text",
                        text: prompt || "这张图片是东里村的哪个地方？请为我详细介绍一下它的历史和特色。"
                    }
                ]
            }
        ];

        const responseText = await callZhipuApi({
            model: "glm-4v",
            messages: messages
        });

        return responseText;
    } catch (error) {
        console.error("Error in identifyPlace:", error);
        return "抱歉，我无法识别这张图片。请确保图片清晰，或者换一张试试。";
    }
};