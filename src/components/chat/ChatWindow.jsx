import { useEffect, useRef } from "react";
import { useChat } from "../../context/ChatContext";
import Message from "./Message";
import Typing from "./Typing";

const ChatWindow = () => {
  const { messages, loading } = useChat();

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  return (
    <div className="h-full overflow-hidden rounded-2xl bg-[#1C2A22]">

      <div className="flex h-full flex-col overflow-y-auto p-5">

        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">

            <h2 className="mb-3 text-4xl font-bold text-[#CEF29D]">
              👋 Welcome to CareerPilot AI
            </h2>

            <p className="max-w-xl text-gray-400">
              Ask anything about your career, resume,
              interview preparation or learning roadmap.
            </p>

          </div>
        ) : (
          <>
            {messages.map((message) => (
              <Message
                key={message.id}
                message={message}
              />
            ))}

            {loading && <Typing />}

            <div ref={bottomRef} />
          </>
        )}

      </div>

    </div>
  );
};

export default ChatWindow;