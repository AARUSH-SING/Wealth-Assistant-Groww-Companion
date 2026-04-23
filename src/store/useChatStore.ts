import { create } from "zustand";
import type { ChatMessage } from "@/lib/types";

interface ChatState {
  messages: ChatMessage[];
  isStreaming: boolean;
  addMessage: (m: ChatMessage) => void;
  appendToLast: (text: string) => void;
  setStreaming: (v: boolean) => void;
  reset: () => void;
}

const greeting: ChatMessage = {
  id: "greet",
  role: "assistant",
  content:
    "Hi Aarush 👋 I'm your Groww Companion. Ask me about your portfolio, market mood, or where to invest your next surplus.",
  createdAt: Date.now(),
};

export const useChatStore = create<ChatState>((set) => ({
  messages: [greeting],
  isStreaming: false,
  addMessage: (m) => set((s) => ({ messages: [...s.messages, m] })),
  appendToLast: (text) =>
    set((s) => {
      const msgs = [...s.messages];
      const last = msgs[msgs.length - 1];
      if (last && last.role === "assistant") {
        msgs[msgs.length - 1] = { ...last, content: last.content + text };
      }
      return { messages: msgs };
    }),
  setStreaming: (v) => set({ isStreaming: v }),
  reset: () => set({ messages: [greeting] }),
}));
