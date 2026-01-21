
import { GoogleGenAI, Type } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateArabicRPHContent = async (data: {
  subject: string;
  topic: string;
  subTopic: string;
  grade: string;
  learningStandard: string;
}) => {
  const ai = getAIClient();
  const prompt = `You are an expert Arabic Language Education consultant.
Generate a professional Lesson Plan (RPH) content in FORMAL MODERN ARABIC for:
Subject: ${data.subject}
Grade: ${data.grade}
Main Topic: ${data.topic}
Sub-topic: ${data.subTopic}
Learning Standard: ${data.learningStandard}

Please provide the output in JSON format with these exact keys:
- objectives: array of 3 strings (Arabic)
- induction: string (Arabic)
- activities: array of 3 strings (Arabic)
- conclusion: string (Arabic)

Use high-quality academic Arabic suitable for professional Malaysian school documentation. Do not include any Malay or English in the JSON values.`;

  try {
    // Fix: Use gemini-3-flash-preview and responseSchema for structured output
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            objectives: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 objectives in Arabic',
            },
            induction: {
              type: Type.STRING,
              description: 'Induction script in Arabic',
            },
            activities: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 activities in Arabic',
            },
            conclusion: {
              type: Type.STRING,
              description: 'Conclusion in Arabic',
            },
          },
          propertyOrdering: ["objectives", "induction", "activities", "conclusion"],
        },
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw new Error("Gagal menjana kandungan AI.");
  }
};
