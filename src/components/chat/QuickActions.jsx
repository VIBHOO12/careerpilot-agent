import { useChat } from "../../context/ChatContext";

const actions = [
  {
    title: "Resume Review",
    prompt: "Review my resume and suggest improvements.",
    agent: "resume",
  },
  {
    title: "Interview Prep",
    prompt: "Start a Java Full Stack mock interview.",
    agent: "interview",
  },
  {
    title: "Learning Roadmap",
    prompt: "Create a React + Spring Boot roadmap.",
    agent: "roadmap",
  },
  {
    title: "Career Advice",
    prompt: "Give me career guidance.",
    agent: "chat",
  },
];

const QuickActions = () => {
  const { sendMessage, setSelectedAgent } = useChat();

  const handleClick = async (item) => {
    setSelectedAgent(item.agent);
    await sendMessage(item.prompt);
  };

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {actions.map((item) => (
        <button
          key={item.title}
          onClick={() => handleClick(item)}
          className="rounded-xl border border-[#2A3C31] bg-[#1C2A22] p-4 transition hover:bg-[#24352B]"
        >
          <h3 className="font-semibold text-[#CEF29D]">
            {item.title}
          </h3>
        </button>
      ))}
    </div>
  );
};

export default QuickActions;