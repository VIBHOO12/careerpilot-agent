
// import ChatWindow from "../components/chat/ChatWindow";
// import ChatBox from "../components/chat/ChatBox";
// import QuickActions from "../components/chat/QuickActions";
// import AgentSelector from "../components/chat/AgentSelector";

// const Chat = () => {
//   return (
//     <div className="flex h-[calc(100vh-100px)] flex-col gap-5">

//       {/* Header */}
//       <div className="rounded-2xl bg-[#1C2A22] p-6 shadow-lg">

//         <h1 className="text-3xl font-bold text-[#CEF29D]">
//           CareerPilot AI Workspace
//         </h1>

//         <p className="mt-2 text-gray-400">
//           Your personal AI Career Coach powered by Agentic AI.
//         </p>

//       </div>

//        {/* Agent Selector */}
//       <AgentSelector />

//        <QuickActions />
//       {/* Chat Area */}
//       <ChatWindow />

//       {/* Input Area */}
//       <ChatBox />

//     </div>
//   );
// };

// export default Chat;

import ChatWindow from "../components/chat/ChatWindow";
import ChatBox from "../components/chat/ChatBox";
import QuickActions from "../components/chat/QuickActions";
import AgentSelector from "../components/chat/AgentSelector";

const Chat = () => {
  return (
    <div className="mx-auto flex h-[calc(100vh-90px)] max-w-7xl flex-col px-4 py-4">

      {/* Top Bar */}
      <div className="mb-3 flex items-center justify-between">

        <div>
          <h1 className="text-2xl font-bold text-[#CEF29D]">
            CareerPilot AI
          </h1>

          <p className="text-sm text-gray-400">
            Agentic Career Assistant
          </p>
        </div>

        <span className="rounded-full bg-[#24352B] px-4 py-2 text-[#7ED957]">
          ● AI Ready
        </span>

      </div>

      {/* Toolbar */}
      <div className="mb-3 flex flex-wrap items-center gap-3">

        <div className="w-56">
          <AgentSelector />
        </div>

        <div className="flex-1">
          <QuickActions />
        </div>

      </div>

      {/* Chat */}
      <div className="flex-1 overflow-hidden rounded-2xl bg-[#18241C]">

        <ChatWindow />

      </div>

      {/* Input */}
      <div className="mt-3">

        <ChatBox />

      </div>

    </div>
  );
};

export default Chat;