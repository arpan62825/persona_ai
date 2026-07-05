import { motion } from "motion/react";

import { HiOutlineSparkles } from "react-icons/hi2";
import useChatStore from "../../store/useChatStore";
import { useEffect } from "react";

const Sidebar = () => {
  const personas = useChatStore((s) => s.personas);
  const setActivePersona = useChatStore((s) => s.setActivePersona);
  const activePersonaId = useChatStore((s) => s.activePersonaId);

  const handleClick = (id) => {
    setActivePersona(id);
  };

  useEffect(() => {
    console.log(activePersonaId);
  }, [activePersonaId]);

  return (
    <div className="bg-[var(--bg-sidebar)] w-sm h-screen max-h-screen border-r border-[var(--border-primary)]">
      {/* persona-ai header */}
      <div className="h-19 flex items-center p-5 gap-3 border-b border-[var(--border-primary)] ">
        <div className="bg-zinc-950 text-white size-10 rounded-xl flex justify-center items-center text-lg">
          <HiOutlineSparkles />
        </div>
        <div className="">
          <h1 className="text-lg font-bold leading-tight">Persona AI</h1>
          <p className="text-xs text-[var(--text-tertiary)] font-light">
            Choose a persona to chat
          </p>
        </div>
      </div>

      <div className="">
        {/* persona card holder*/}
        {personas.map((persona) => {
          return (
            <div
              key={persona.id}
              onClick={() => handleClick(persona.id)}
              className={`${activePersonaId === persona.id ? "bg-[var(--bg-active)]" : ""}`}
            >
              <div className="chat-persona-header px-8 py-3 border-b border-[var(--border-secondary)] hover:cursor-pointer hover:bg-[var(--bg-hover)] ">
                <div className="profile-wrapper">
                  <img
                    src={persona.image}
                    alt={persona.name}
                    className="size-10 rounded-full"
                  />
                </div>
                <div className="description-wrapper">
                  <p className="name">{persona.name}</p>
                  <p className="about">{persona.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
