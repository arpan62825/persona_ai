import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

const Common = () => {
  return (
    <div className="h-full w-full flex flex-col justify-center items-center">
      <div className="w-20 h-20 bg-[var(--bg-secondary)] rounded-3xl flex justify-center items-center mb-6">
        <HiOutlineChatBubbleLeftRight
          style={{ fontSize: "32px", color: "var(--text-tertiary)" }}
        />
      </div>
      <h2 className="text-xl text-[var(--text-primary)] mb-2">
        Welcome to Persona AI
      </h2>
      <p className="text-sm text-[var(--text-tertiary)] max-w-xs leading-relaxed text-center">
        Select a persona from the sidebar to start a conversation. Each persona
        has a unique personality and expertise.
      </p>
    </div>
  );
};

export default Common;
