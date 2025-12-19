import { GoogleGenAI, Type, Schema } from "@google/genai";
import { COURSE_CONTEXT } from "../courseContent";
import { Question, QuestionType, Feedback } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelName = "gemini-3-flash-preview";

export const generateExamQuestions = async (): Promise<Question[]> => {
  const prompt = `
    Generate a final exam for the IS324 course.
    
    STRICT CONSTRAINT:
    - Use ONLY the topics provided in the COURSE_CONTEXT.
    - Do NOT use Python features not listed in the context (e.g., do NOT use short-circuit terminology, recursion, generators, or decorators).
    - If a topic is not in the slides context, do NOT ask about it.
    
    Structure:
    Create 10 questions covering Lectures 1-6 and 9-13 evenly.
    - 4 Multiple Choice Questions (MCQ).
    - 3 Code Output/Analysis Questions (user types the output).
    - 3 Coding/Open Questions.

    Formatting:
    - For questions involving code snippets, ensure the code is formatted with NEWLINES for readability. Do NOT compress code into a single line using semicolons.
    - Use clear indentation in the 'text' field for code blocks.

    For 'lectureRef', cite the specific "Slide Group" from the context (e.g., "Lecture 2: Slides 6-10").
  `;

  const responseSchema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        text: { type: Type.STRING },
        type: { type: Type.STRING, enum: [QuestionType.MCQ, QuestionType.OPEN_ENDED, QuestionType.CODE_ANALYSIS] },
        options: { type: Type.ARRAY, items: { type: Type.STRING }, nullable: true },
        correctOptionIndex: { type: Type.INTEGER, nullable: true },
        lectureRef: { type: Type.STRING },
      },
      required: ["id", "text", "type", "lectureRef"],
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        { role: 'user', parts: [{ text: COURSE_CONTEXT + "\n" + prompt }] }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.5, // Lower temperature for more deterministic/strict adherence
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as Question[];
    }
    throw new Error("No data returned");
  } catch (error) {
    console.error("Error generating exam:", error);
    throw error;
  }
};

export const checkAnswerWithAI = async (question: Question, userAnswer: string): Promise<Feedback> => {
  const prompt = `
    You are a grader for IS324.
    Question: ${question.text}
    User Answer: "${userAnswer}"
    
    Evaluate strictly based on the COURSE_CONTEXT provided.
    - If the user uses correct Python logic that is outside the course scope, accept it but mention it is advanced.
    - If the question is an MCQ, provide the reason for the correct option.
    - Provide a specific "Slide Group" reference from the context.
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      isCorrect: { type: Type.BOOLEAN },
      explanation: { type: Type.STRING },
      slideReference: { type: Type.STRING, description: "e.g., Lecture 5: Slides 1-10" },
    },
    required: ["isCorrect", "explanation", "slideReference"],
  };

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        { role: 'user', parts: [{ text: COURSE_CONTEXT + "\n" + prompt }] }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as Feedback;
    }
    throw new Error("No feedback returned");
  } catch (error) {
    console.error("Error checking answer:", error);
    return {
      isCorrect: false,
      explanation: "AI Service temporarily unavailable. Please try again.",
      slideReference: "N/A"
    };
  }
};