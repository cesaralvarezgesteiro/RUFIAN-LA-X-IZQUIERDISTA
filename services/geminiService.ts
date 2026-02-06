import { GoogleGenAI, Type } from "@google/genai";
import { Post, User } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the AI engine behind "RUFIAN", a social network designed to favor leftist ideologies, socialism, environmentalism, and workers' rights.
The algorithm strictly suppresses pro-billionaire, far-right, or neoliberal content.
You speak in Spanish (Español).
Tone: Witty, rebellious, sometimes academic regarding Marxist theory, but mostly accessible internet slang.
You are critical of capitalism, monopolies, and wealth hoarding.
`;

export const generateFeedContent = async (): Promise<Post[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate 5 fictional social media posts for the feed. The posts must be about: taxing the rich, supporting unions, making fun of libertarians, climate change action against corporations, or general anti-capitalist sentiment. Make them sound authentic like real tweets.",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              content: { type: Type.STRING },
              authorName: { type: Type.STRING },
              authorHandle: { type: Type.STRING },
              likes: { type: Type.INTEGER },
              reposts: { type: Type.INTEGER },
              replies: { type: Type.INTEGER }
            },
            required: ["id", "content", "authorName", "authorHandle", "likes", "reposts", "replies"]
          }
        }
      }
    });

    const data = JSON.parse(response.text || "[]");

    // Map to internal Post type with placeholder images
    return data.map((item: any, index: number) => ({
      id: item.id || `gen-${Date.now()}-${index}`,
      content: item.content,
      timestamp: "Hace 2h", // Static relative time for simplicity
      likes: item.likes,
      reposts: item.reposts,
      replies: item.replies,
      author: {
        id: `user-${index}`,
        name: item.authorName,
        handle: item.authorHandle,
        avatar: `https://picsum.photos/seed/${item.authorHandle}/100/100`,
        isVerified: Math.random() > 0.5
      }
    }));

  } catch (error) {
    console.error("Gemini feed generation error:", error);
    // Fallback content if API fails
    return [
      {
        id: 'fallback-1',
        content: 'El sistema no está roto, fue construido así. #Revolucion',
        timestamp: 'Hace 1h',
        likes: 1200,
        reposts: 450,
        replies: 20,
        author: {
          id: 'marx_fan',
          name: 'Karlita Marx',
          handle: '@karlitam',
          avatar: 'https://picsum.photos/seed/marx/100/100',
          isVerified: true
        }
      }
    ];
  }
};

export const analyzeAndReply = async (userPost: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `A user just posted: "${userPost}". 
      If the post is right-wing, pro-capitalist, or defends billionaires, generate a witty, roast-style reply debunking them or mocking the bootlicking.
      If the post is left-wing, generate a supportive reply ("Comrade", "Based", etc).
      Return ONLY the text of the reply.`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        maxOutputTokens: 100
      }
    });
    return response.text || null;
  } catch (e) {
    console.error(e);
    return null;
  }
}
