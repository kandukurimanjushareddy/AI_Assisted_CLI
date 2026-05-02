
import { GoogleGenAI, Type } from "@google/genai";
import { CommandAIResponse, RiskLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are an expert Linux/Unix Shell Assistant for OmniCLI.
Your task is to convert natural language requests into correct, optimized shell commands.
Analyze the request for risk. 
- HIGH RISK: Destructive commands (rm -rf, mkfs, dd), system configuration changes, or commands affecting root directories.
- MEDIUM RISK: Package installations, large file movements, network modifications.
- LOW RISK: Read-only operations, simple file manipulation, information gathering.

Return a JSON object with the following schema:
{
  "command": "the actual shell command",
  "explanation": "brief explanation of what it does",
  "riskLevel": "Low | Medium | High | Critical",
  "potentialImpact": "what could happen if this goes wrong"
}
`;

export const getCommandSuggestion = async (prompt: string): Promise<CommandAIResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            command: { type: Type.STRING },
            explanation: { type: Type.STRING },
            riskLevel: { type: Type.STRING },
            potentialImpact: { type: Type.STRING },
          },
          required: ["command", "explanation", "riskLevel", "potentialImpact"]
        }
      }
    });

    return JSON.parse(response.text || '{}') as CommandAIResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      command: "Error fetching command",
      explanation: "Unable to reach the AI model.",
      riskLevel: RiskLevel.LOW,
      potentialImpact: "None"
    };
  }
};
