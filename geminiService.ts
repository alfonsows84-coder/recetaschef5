
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from "./types";

// Vite reemplazará process.env.API_KEY directamente por su valor de texto
// No usamos wrappers complejos para evitar errores de referencia en Safari
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const RECIPE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    description: { type: Type.STRING },
    time: { type: Type.STRING },
    difficulty: { type: Type.STRING },
    category: { type: Type.STRING },
    tags: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    ingredients: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          amount: { type: Type.STRING }
        },
        required: ["name", "amount"]
      }
    },
    steps: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    nutritionalInfo: {
      type: Type.OBJECT,
      properties: {
        kcal: { type: Type.NUMBER },
        protein: { type: Type.STRING },
        carbs: { type: Type.STRING },
        fats: { type: Type.STRING }
      }
    }
  },
  required: ["name", "description", "time", "difficulty", "ingredients", "steps"]
};

export const extractRecipeFromText = async (text: string): Promise<Partial<Recipe>> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Extrae la receta del siguiente texto y devuélvela en formato JSON estructurado: ${text}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: RECIPE_SCHEMA
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error (Extract):", error);
    throw error;
  }
};

export const generateRecipeFromPrompt = async (prompt: string): Promise<Partial<Recipe>> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Eres un chef experto. Crea una receta única basada en esta petición: "${prompt}". La receta debe ser creativa, precisa y deliciosa.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: RECIPE_SCHEMA
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error (Generate):", error);
    throw error;
  }
};
