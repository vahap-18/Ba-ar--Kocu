import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { ExamResult } from '../types';

const getClient = (): GoogleGenAI => {
    const apiKey = process.env.API_KEY || ''; 
    return new GoogleGenAI({ apiKey });
};

export const generateCoachingAdvice = async (
  message: string, 
  recentExams: ExamResult[], 
  currentGoals: string[]
): Promise<string> => {
  try {
    const ai = getClient();
    
    const examSummary = recentExams.slice(-3).map(e => 
      `${e.name} (${e.date}): Toplam ${e.total} Net (Mat: ${e.scores['Matematik']}, Tr: ${e.scores['Türkçe']}, Fen: ${e.scores['Fen Bilimleri']}, Sos: ${e.scores['Sosyal Bilimler']})`
    ).join('\n');

    const goalsSummary = currentGoals.join(', ');

    const prompt = `
      Sen "Study Coach" adında, YKS 2026 öğrencileri için tasarlanmış üst düzey bir yapay zeka koçusun.
      Öğrencinin son deneme sonuçları: ${examSummary}
      Öğrencinin güncel hedefleri: ${goalsSummary}
      
      Öğrenci sorusu: "${message}"
      
      Kısa, motive edici, emojili ve taktiksel cevap ver.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Şu an bağlantı kurulamadı.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Bağlantı hatası. İnternetini kontrol et.";
  }
};

export const breakdownGoal = async (goalText: string): Promise<string[]> => {
  try {
    const ai = getClient();
    const prompt = `
      Bu büyük YKS çalışma hedefini 3-5 tane küçük, somut ve uygulanabilir alt göreve böl.
      Hedef: "${goalText}"
      
      Çıktı formatı: JSON Array of strings. Sadece JSON array döndür.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return [goalText];
  } catch (error) {
    console.error("Breakdown Error:", error);
    return [goalText];
  }
};

export const generateFlashcards = async (topic: string): Promise<{front: string, back: string}[]> => {
  try {
    const ai = getClient();
    const prompt = `
      "${topic}" konusu hakkında YKS müfredatına uygun 5 adet bilgi kartı (Soru - Cevap) hazırla.
      Zorluk: Orta-Zor.
      
      Çıktı formatı JSON: [{ "front": "soru", "back": "kısa cevap" }]
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        front: { type: Type.STRING },
                        back: { type: Type.STRING }
                    }
                }
            }
        }
    });

    if (response.text) {
        return JSON.parse(response.text);
    }
    return [];
  } catch (e) {
      console.error(e);
      return [];
  }
}