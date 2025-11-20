import { GoogleGenAI } from "@google/genai";
import { AppState } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeReport = async (data: AppState): Promise<string> => {
  // Prepare a summary for the prompt
  const dataSummary = JSON.stringify(data, null, 2);

  const prompt = `
    You are a senior electrical engineer reviewing a PV Array Test Report. 
    Analyze the following JSON data representing the test results.
    
    Check for:
    1. Consistency in Voc and Isc across strings (if multiple strings exist).
    2. Any potential safety issues (e.g., low insulation resistance).
    3. Completeness of critical data.
    
    Data:
    ${dataSummary}

    Provide a concise, professional summary of your findings formatted in Markdown. 
    Start with a "Status: PASS/ATTENTION/FAIL" line.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Error analyzing report. Please check your network or API key.";
  }
};

export const scanNameplate = async (base64Image: string): Promise<{ voc?: string, isc?: string, module?: string }> => {
  // Remove data URL header if present
  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg);base64,/, "");

  const prompt = `
    Analyze this image of a solar module nameplate. 
    Extract the following values:
    1. Voc (Open Circuit Voltage)
    2. Isc (Short Circuit Current)
    3. Module Manufacturer/Model Name

    Return ONLY a valid JSON object with keys: "voc", "isc", "module". 
    Do not include markdown formatting or extra text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanBase64
            }
          },
          { text: prompt }
        ]
      }
    });

    const text = response.text?.replace(/```json/g, '').replace(/```/g, '').trim();
    if (!text) return {};
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    throw error;
  }
};