import { chatAgent } from "./chatAgent";
import { resumeAgent } from "./resumeAgent";
import { interviewAgent } from "./interviewAgent";
import { roadmapAgent } from "./roadmapAgent";

/**
 * Routes the user's request
 * to the correct AI agent.
 */

export const routeAgent = async (
  message,
  selectedAgent = "auto"
) => {
  // Manual selection from UI
  switch (selectedAgent) {
    case "resume":
      return await resumeAgent(message);

    case "interview":
      return await interviewAgent(message);

    case "roadmap":
      return await roadmapAgent(message);

    case "career":
      return await chatAgent(message);

    default:
      break;
  }

  // Automatic routing based on keywords
  const input = message.toLowerCase();

  if (
    input.includes("resume") ||
    input.includes("cv") ||
    input.includes("ats")
  ) {
    return await resumeAgent(message);
  }

  if (
    input.includes("interview") ||
    input.includes("hr") ||
    input.includes("technical")
  ) {
    return await interviewAgent(message);
  }

  if (
    input.includes("roadmap") ||
    input.includes("learn") ||
    input.includes("skill")
  ) {
    return await roadmapAgent(message);
  }

  // Default Agent
  return await chatAgent(message);
};