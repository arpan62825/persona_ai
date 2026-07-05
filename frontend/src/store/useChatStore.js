import { create } from "zustand";
import personas from "../data/persona.js";

const useChatStore = create((set, get) => ({
  personas: personas,
  activePersonaId: null,

  setActivePersona: (id) => {
    const { personas } = get();

    const persona = personas.find((p) => id === p.id);
    set({ activePersonaId: persona.id });
  },

  getActivePersona: () => {
    const { personas, activePersonaId } = get();
    return personas.find((p) => p.id === activePersonaId) || null;
  },
}));

export default useChatStore;
