import ChatPanel from "../components/chat/ChatPanel.jsx";
import Common from "../components/common/Common.jsx";
import Sidebar from "../components/sidebar/Sidebar.jsx";
import useChatStore from "../store/useChatStore.js";

const AppLayout = () => {
  const activePersonaId = useChatStore((s) => s.activePersonaId);
  return (
    <div className="flex w-full h-full">
      <div>
        <Sidebar />
      </div>
      <div className="flex-1 h-screen w-full">
        {activePersonaId ? <ChatPanel /> : <Common />}
      </div>
    </div>
  );
};

export default AppLayout;
