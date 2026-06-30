import { useState } from "react";
import { useChat } from "../context/ChatContext";

const Chat = () => {
  const [text, setText] = useState("");

  const { messages, sendMessage, loading } = useChat();

  const handleSubmit = async () => {
    await sendMessage(text);
    setText("");
  };

  return (
    <div className="max-w-3xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        AI Test
      </h1>

      <textarea
        rows={5}
        className="w-full rounded-xl border p-4 text-white"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="mt-4 rounded-lg bg-green-400 px-6 py-3 text-black"
      >
        Send
      </button>

      {loading && (
        <p className="mt-5">
          Thinking...
        </p>
      )}

      <div className="mt-8 space-y-4">

        {messages.map((msg) => (
          <div
            key={msg.id}
            className="rounded-xl bg-gray-800 p-4"
          >
            <strong>{msg.role}</strong>

            <p>{msg.content}</p>
          </div>
        ))}

      </div>

    </div>
  );
};

export default Chat;