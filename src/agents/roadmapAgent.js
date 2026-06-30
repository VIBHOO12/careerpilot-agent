import { generateResponse } from "../services/ai/gemini";

export const roadmapAgent = async (message) => {
  const prompt = `
You are a career mentor.

Create a personalized learning roadmap.

Include:

- Weekly Plan
- Skills
- Resources
- Projects

Goal:

${message}
`;

  return await generateResponse(prompt);
};