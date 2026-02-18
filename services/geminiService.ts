
import { GoogleGenAI, Type } from "@google/genai";
import { SoilType, Season } from "../types";

export const getGeminiClient = () => {
  // Use process.env.API_KEY directly as required by guidelines
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

const getLanguageInstruction = (lang: string) => {
  const map: Record<string, string> = {
    en: "English",
    te: "Telugu",
    hi: "Hindi",
    mr: "Marathi",
    ur: "Urdu"
  };
  return `IMPORTANT: Respond entirely in ${map[lang] || 'English'} language.`;
};

/**
 * Use Gemini 3 Pro (Thinking) for complex crop reasoning
 */
export async function getCropRecommendation(location: string, soil: SoilType, season: Season, lang: string = 'en') {
  const ai = getGeminiClient();
  const langPrompt = getLanguageInstruction(lang);
  const prompt = `Act as an expert agronomist. Given location: ${location}, soil type: ${soil}, and season: ${season}, suggest top 3 crops. 
  Explain why each is suitable, mention profit potential in local currency, and list specific farming requirements. ${langPrompt}`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      thinkingConfig: { thinkingBudget: 16000 },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            cropName: { type: Type.STRING },
            explanation: { type: Type.STRING },
            profitPotential: { type: Type.STRING },
            requirements: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["cropName", "explanation", "profitPotential", "requirements"]
        }
      }
    }
  });

  return JSON.parse(response.text || "[]");
}

/**
 * Use Gemini 3 Pro for leaf analysis with vision capabilities
 */
export async function analyzePlantDisease(base64Image: string, lang: string = 'en') {
  const ai = getGeminiClient();
  const langPrompt = getLanguageInstruction(lang);
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: {
      parts: [
        { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/jpeg' } },
        { text: `Analyze this plant leaf for disease. Identify the disease name, provide a confidence level as a decimal value (0.0 to 1.0), detailed treatment steps, and prevention advice. ${langPrompt}` }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          confidence: { type: Type.NUMBER },
          treatment: { type: Type.STRING },
          prevention: { type: Type.STRING }
        },
        required: ["name", "confidence", "treatment", "prevention"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}

/**
 * Use Gemini 3 Flash (Search Grounding) for real-time market prices
 */
export async function getMarketPrices(region: string, lang: string = 'en') {
  const ai = getGeminiClient();
  const langPrompt = getLanguageInstruction(lang);
  const prompt = `Find the latest real-time agricultural market prices for major crops in ${region}. Include Rice, Wheat, Tomato, Maize, and Cotton. Provide the price per quintal/kg and the percentage change. ${langPrompt}`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  const grounding = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  return {
    text: response.text,
    sources: grounding || []
  };
}

/**
 * Use Gemini 3 Flash (Search Grounding) for current weather
 */
export async function getWeatherData(city: string, lang: string = 'en') {
  const ai = getGeminiClient();
  const langPrompt = getLanguageInstruction(lang);
  const prompt = `Provide the current weather report for ${city}, including temperature, humidity, rainfall probability, and wind speed. Also give a short advice for farmers based on this weather. ${langPrompt}`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
}
