
// import { useState } from "react";
// import { IoSend } from "react-icons/io5";
// import { useChat } from "../../context/ChatContext";


// const ChatBox = () => {
//   const [text, setText] = useState("");

//   const { sendMessage, loading } = useChat();

//   const handleSend = async () => {
//     if (!text.trim()) return;

//     await sendMessage(text);

//     setText("");
//   };

//   return (
//     <div className="rounded-2xl bg-[#1C2A22] p-5">

//       <div className="flex gap-4">

//         <textarea
//           rows={2}
//           placeholder="Ask CareerPilot AI..."
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           className="flex-1 resize-none rounded-xl border border-[#2A3C31] bg-[#24352B] p-4 text-white outline-none"
//         />

//         <button
//           onClick={handleSend}
//           disabled={loading}
//           className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#CEF29D] text-2xl text-[#101C14] transition hover:scale-105"
//         >
//           <IoSend />
//         </button>

//       </div>

//     </div>
//   );
// };

// export default ChatBox;

import { useState } from "react";
import { IoSend } from "react-icons/io5";
import { HiSparkles } from "react-icons/hi2";
import { useChat } from "../../context/ChatContext";

const ChatBox = () => {
  const [text, setText] = useState("");
  const { sendMessage, loading } = useChat();

  const handleSend = async () => {
    if (!text.trim()) return;

    await sendMessage(text);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="rounded-2xl border border-[#2A3C31] bg-[#1C2A22] p-5 shadow-xl">

      <div className="flex items-center gap-2 mb-3">

        <HiSparkles className="text-[#CEF29D] text-xl" />

        <h3 className="font-semibold text-[#CEF29D]">
          Ask CareerPilot AI
        </h3>

      </div>

      <div className="flex gap-4">

        <textarea
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about Resume, Java, React, Interview, Career..."
          className="flex-1 resize-none rounded-xl border border-[#2A3C31] bg-[#24352B] p-4 text-white placeholder:text-gray-500 outline-none focus:border-[#CEF29D]"
        />

        <button
          disabled={loading}
          onClick={handleSend}
          className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#CEF29D] text-2xl text-[#101C14] transition duration-300 hover:scale-105 hover:bg-[#b8e97d]"
        >
          <IoSend />
        </button>

      </div>

      <p className="mt-3 text-xs text-gray-500">
        Press <span className="text-[#CEF29D]">Enter</span> to send •
        <span className="ml-1 text-[#CEF29D]">Shift + Enter</span> for a new line
      </p>

    </div>
  );
};

export default ChatBox;