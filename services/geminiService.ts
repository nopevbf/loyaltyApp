
import { GoogleGenAI, Type } from "@google/genai";
import { Customer } from "../types";

export const getCustomerInsights = async (customers: Customer[]): Promise<any> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const customerDataSummary = customers.map(c => 
    `Name: ${c.name}, Owned: ${c.totalPoints}, Redeemed: ${c.redeemedPoints}, Tier: ${c.tier}`
  ).join("\n");

  const prompt = `Analyze this customer segment based on their loyalty points and provide a marketing strategy.
  The current segment has ${customers.length} customers.
  Data:
  ${customerDataSummary}
  
  Provide a JSON response with a summary of the group and 3 specific strategic recommendations.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["summary", "recommendations"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      summary: "Could not generate automated insights at this time.",
      recommendations: ["Ensure your API key is valid", "Try narrowing your filter criteria", "Manually review the high-value customers"]
    };
  }
};
