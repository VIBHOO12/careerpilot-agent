import { useChat } from "../../context/ChatContext";

const AgentSelector = () => {
  const { selectedAgent, setSelectedAgent } = useChat();

  return (
    <div className="rounded-2xl border border-[#2A3C31] bg-[#1C2A22] p-4 shadow-md">
      <label className="mb-2 block text-sm font-medium text-[#CEF29D]">
        Active AI Agent
      </label>

      <select
        value={selectedAgent}
        onChange={(e) => setSelectedAgent(e.target.value)}
        className="w-full rounded-xl border border-[#2A3C31] bg-[#24352B] px-4 py-3 text-white outline-none"
      >
        <option value="auto">🤖 Auto Router</option>
        <option value="chat">💬 Career Coach</option>
        <option value="resume">📄 Resume Reviewer</option>
        <option value="interview">🎤 Interview Coach</option>
        <option value="roadmap">🗺️ Learning Roadmap</option>
      </select>
    </div>
  );
};

export default AgentSelector;