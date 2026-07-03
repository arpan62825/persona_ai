import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

const EmptyState = () => {
  return (
    <div className="empty-state">
      <div className="w-20 h-20 bg-[var(--bg-secondary)] rounded-3xl flex justify-center items-center mb-6">
        <HiOutlineChatBubbleLeftRight
          style={{ fontSize: "32px", color: "var(--text-tertiary)" }}
        />
      </div>
      <h2 className="text-xl text-[var(--text-primary)] mb-2">
        Welcome to Persona AI
      </h2>
      <p className="text-sm text-[var(--text-tertiary)] align-middle max-w-xs leading-relaxed">
        Select a persona from the sidebar to start a conversation. Each persona
        has a unique personality and expertise.
      </p>
    </div>
  );
};

export default EmptyState;
