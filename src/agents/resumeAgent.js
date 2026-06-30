import { generateResponse } from "../services/ai/gemini";

export const resumeAgent = async (resume) => {
  const prompt = `
You are an ATS Resume Reviewer.

Analyze the resume.

Return in markdown.

Include:

# ATS Score

# Strengths

# Weaknesses

# Missing Skills

# Suggestions

Resume:

${resume}
`;

  return await generateResponse(prompt);
};