import { BsChevronLeft } from "react-icons/bs";
import useChatStore from "../../store/useChatStore.js";
import { useEffect } from "react";

const ChatHeader = () => {
  const getActivePersona = useChatStore((s) => s.getActivePersona);
  const persona = getActivePersona();

  useEffect(() => {
    console.log(persona);
  }, [persona]);

  if (!persona) return null;

  return (
    <div className=" h-full chat-header flex w-full border-b-[0.5px] border-[var(--border-primary)] ">
      <div className="icon-wrapper cursor-pointer size-6">
        <BsChevronLeft />
      </div>
      <div className="chat-persona-header">
        <div className="profile-wrapper">
          <img
            src={persona.image}
            alt={persona.name}
            className="size-10 rounded-full"
          />
        </div>
        <div className="description-wrapper">
          <p className="name">{persona.name}</p>
          <p className="about">{persona.description}.</p>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
