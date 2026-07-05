import { useState } from "react";
import { HiOutlinePaperAirplane } from "react-icons/hi2";
import useChatStore from "../../store/useChatStore";

const ChatInput = () => {
  const [text, setText] = useState("");
  const sendMessage = useChatStore((s) => s.sendMessage);
  const isTyping = useChatStore((s) => s.isTyping);

  const handleSend = () => {
    if (!text.trim() || isTyping) return;
    sendMessage(text);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const canSend = text.trim() && !isTyping;

  return (
    <div className="w-full h-full flex justify-center items-center">
      <div className=" h-8/14 w-180 flex items-center justify-between gap-3 rounded-full pl-8 pr-1.5 max-w-215 border border-[var(--border-primary)] bg-[var(--bg-input)] focus-within:bg-[var(--bg-input-focus)] ">
        <input
          type="text"
          placeholder="Message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isTyping}
          className="focus:outline-none"
        />
        <button
          onClick={handleSend}
          disabled={!canSend}
          className={`send-btn ${canSend ? "active" : "inactive"} bg-[var(--bg-tertiary)] size-11 flex justify-center items-center rounded-full`}
          aria-label="Send message"
        >
          <HiOutlinePaperAirplane />
        </button>
      </div>
    </div>
  );
};

export default ChatInput;
