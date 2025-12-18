
import { GoogleGenAI, Type } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const generateProductDescription = async (productName: string, category: string, lang: 'en' | 'ar' = 'en') => {
  const ai = getAIClient();
  const prompt = lang === 'en' 
    ? `Generate a professional, SEO-optimized e-commerce product description for a ${category} item named "${productName}". Focus on luxury, quality, and style.`
    : `قم بإنشاء وصف احترافي ومحسن لمحركات البحث لمنتج في فئة ${category} باسم "${productName}". ركز على الفخامة والجودة والأناقة.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Description generation failed.";
  } catch (error) {
    console.error("AI Generation Error:", error);
    return "Error generating description.";
  }
};

export const smartSearchRecommend = async (query: string, availableProducts: any[]) => {
  const ai = getAIClient();
  const productList = availableProducts.map(p => `${p.name} (${p.category})`).join(', ');
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user is searching for: "${query}". Based on this list of products: [${productList}], which 3 are the most relevant? Return the names in JSON array format.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      }
    }
  });

  try {
    return JSON.parse(response.text || '[]');
  } catch {
    return [];
  }
};
