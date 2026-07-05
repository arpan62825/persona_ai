import ChatHeader from "./ChatHeader.jsx";
import ChatInput from "./ChatInput.jsx";
import MessageList from "./MessageList.jsx";

const ChatPanel = () => {
  return (
    <div className="h-screen grid grid-rows-24">
      <div className="row-span-2">
        <ChatHeader />
      </div>
      <div className="row-span-19 overflow-y-auto">
        <MessageList />
      </div>
      <div className="row-span-3">
        <ChatInput />
      </div>
    </div>
  );
};

export default ChatPanel;
