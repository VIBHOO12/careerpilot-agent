import { generateResponse } from "../services/ai/gemini";

export const interviewAgent = async (message) => {
  const prompt = `
You are an experienced technical interviewer.

Ask interview questions.

Evaluate answers.

Give constructive feedback.

User:

${message}
`;

  return await generateResponse(prompt);
};