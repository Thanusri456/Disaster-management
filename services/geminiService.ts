import { GoogleGenAI, Type } from "@google/genai";
import { DamageReport, District } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const GeminiService = {
  /**
   * Analyzes an uploaded image for disaster damage assessment
   */
  async analyzeDamage(base64Image: string): Promise<DamageReport> {
    try {
      const model = 'gemini-2.5-flash';
      
      const response = await ai.models.generateContent({
        model,
        contents: {
            parts: [
                {
                    inlineData: {
                        mimeType: 'image/jpeg',
                        data: base64Image
                    }
                },
                {
                    text: `Analyze this image for disaster management in Andhra Pradesh. 
                    Identify if there is flooding, structural damage, or people in need of rescue.
                    Provide a structured JSON response.`
                }
            ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              structuralDamage: { type: Type.STRING, description: "Description of damage to roads, buildings, bridges" },
              estimatedCost: { type: Type.STRING, description: "Estimated financial impact classification (Low/Medium/High)" },
              priorityLevel: { type: Type.STRING, description: "Rescue priority: Critical, High, Moderate, Low" },
              humanPresenceDetected: { type: Type.BOOLEAN, description: "Are there humans visible needing help?" },
              summary: { type: Type.STRING, description: "Brief executive summary for disaster response teams" }
            }
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error("No response from AI");
      return JSON.parse(text) as DamageReport;

    } catch (error) {
      console.error("Gemini Analysis Error:", error);
      throw new Error("Failed to analyze image.");
    }
  },

  /**
   * Predicts potential impact based on weather data
   */
  async predictImpact(district: District): Promise<string> {
    try {
      const model = 'gemini-2.5-flash';
      const prompt = `
        Current Situation in ${district.name}, Andhra Pradesh:
        - Rainfall: ${district.rainfall}mm
        - Wind Speed: ${district.windSpeed} km/h
        - Active Disasters: ${district.activeDisasters.join(', ')}
        - Population Density: High

        Predict the potential impact over the next 24 hours. Suggest specific actions for local administration. 
        Keep it concise (max 3 sentences).
      `;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });

      return response.text || "Unable to generate prediction.";
    } catch (error) {
        console.error("Gemini Prediction Error:", error);
        return "AI Prediction unavailable at this moment.";
    }
  }
};
