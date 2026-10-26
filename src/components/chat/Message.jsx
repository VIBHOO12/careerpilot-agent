import { FaRobot, FaUser } from "react-icons/fa";
import ReactMarkdown from "react-markdown";

const Message = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <div
      className={`mb-6 flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex max-w-[80%] gap-3 ${
          isUser ? "flex-row-reverse" : "flex-row"
        }`}
      >
        {/* Avatar */}
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full ${
            isUser
              ? "bg-[#7ED957]"
              : "bg-[#CEF29D]"
          }`}
        >
          {isUser ? (
            <FaUser className="text-[#101C14]" />
          ) : (
            <FaRobot className="text-[#101C14]" />
          )}
        </div>

        {/* Bubble */}
        <div
          className={`rounded-2xl px-5 py-4 shadow-lg ${
            isUser
              ? "bg-[#7ED957] text-[#101C14]"
              : "bg-[#24352B] text-white"
          }`}
        >
          <ReactMarkdown>
            {message.content}
          </ReactMarkdown>

          <p className="mt-2 text-right text-xs opacity-60">
            {new Date(message.id).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Message;