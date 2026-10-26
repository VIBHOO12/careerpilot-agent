const Typing = () => {
  return (
    <div className="mt-4 flex items-center gap-3">
      {/* AI Avatar */}
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#CEF29D] text-lg font-bold text-[#101C14]">
        AI
      </div>

      {/* Typing Bubble */}
      <div className="rounded-2xl bg-[#24352B] px-5 py-4">
        <div className="flex gap-2">
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#CEF29D]"></span>

          <span
            className="h-2 w-2 animate-bounce rounded-full bg-[#CEF29D]"
            style={{ animationDelay: "0.2s" }}
          ></span>

          <span
            className="h-2 w-2 animate-bounce rounded-full bg-[#CEF29D]"
            style={{ animationDelay: "0.4s" }}
          ></span>
        </div>

        <p className="mt-2 text-xs text-gray-400">
          CareerPilot AI is thinking...
        </p>
      </div>
    </div>
  );
};

export default Typing;