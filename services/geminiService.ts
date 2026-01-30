
import { GoogleGenAI, Type } from "@google/genai";
import { Student } from "../types";

export const getAIInsights = async (students: Student[]): Promise<string> => {
  if (students.length === 0) return "No student data available for analysis.";

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const studentDataSummary = students.map(s => 
    `${s.name} (S/N: ${s.serialNumber}) in ${s.subject}: CA1=${s.ca1}/20, CA2=${s.ca2}/20, Exam=${s.exam}/60, Total=${s.total}, Grade=${s.grade}`
  ).join('\n');

  const prompt = `
    As an educational data analyst, analyze the following student performance data for their respective subjects and provide:
    1. A brief executive summary of overall class performance, noting differences between subjects if applicable.
    2. Identification of any performance trends (e.g., are CA scores correlating with exam scores? are some subjects harder?).
    3. Specific recommendations for students who are underperforming (Grade D, E, or F).
    4. Suggestions for the teacher on topics or subjects that might need re-teaching based on common patterns.

    Data:
    ${studentDataSummary}

    Keep the response professional, encouraging, and formatted in clear sections with bullet points.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text || "Could not generate insights at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The AI analyst is currently unavailable. Please check your connection or try again later.";
  }
};
