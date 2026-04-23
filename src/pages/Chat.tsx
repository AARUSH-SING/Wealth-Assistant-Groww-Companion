import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Header } from "@/components/Header";
import { ChatMessage } from "@/components/ChatMessage";
import { SuggestionChip } from "@/components/SuggestionChip";
import { useChatStore } from "@/store/useChatStore";
import { SUGGESTION_PROMPTS } from "@/lib/constants";
import { callChat } from "@/lib/api";
import { Mic, SendHorizonal } from "lucide-react";
import { toast } from "sonner";

const Chat = () => {
  const { messages, addMessage, isStreaming, setStreaming } = useChatStore();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = async (text: string) => {
    if (!text.trim() || isStreaming) return;
    const userMsg = { id: crypto.randomUUID(), role: "user" as const, content: text, createdAt: Date.now() };
    addMessage(userMsg);
    setInput("");
    setStreaming(true);

    try {
      const next = [...messages, userMsg];
      const res = await callChat(next);
      addMessage({
        id: crypto.randomUUID(),
        role: "assistant",
        content: res.reply,
        card: res.card,
        createdAt: Date.now(),
      });
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Something went wrong";
      if (msg.includes("429")) toast.error("Rate limit reached. Try again in a moment.");
      else if (msg.includes("402")) toast.error("AI credits exhausted. Add credits in workspace.");
      else toast.error("Couldn't reach the assistant. Please retry.");
      addMessage({
        id: crypto.randomUUID(),
        role: "assistant",
        content: "I'm having trouble responding right now. Please try again.",
        createdAt: Date.now(),
      });
    } finally {
      setStreaming(false);
    }
  };

  return (
    <AppShell>
      <Header title="AI Companion" subtitle="Always-on financial assistant" />

      <div ref={scrollRef} className="space-y-4 pt-2 pb-44 overflow-y-auto">
        {messages.map((m) => (
          <ChatMessage key={m.id} message={m} />
        ))}
        {isStreaming && (
          <div className="px-5 flex gap-2 text-muted-foreground text-xs items-center">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Companion is thinking…
          </div>
        )}
      </div>

      <div className="fixed bottom-0 inset-x-0 z-30 mx-auto max-w-md bg-background/95 backdrop-blur-xl border-t border-border">
        <div className="px-4 pt-3">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3">
            {SUGGESTION_PROMPTS.map((p) => (
              <SuggestionChip key={p} label={p} onClick={() => send(p)} />
            ))}
          </div>
        </div>
        <div className="px-4 pb-20">
          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="flex items-center gap-2 rounded-2xl bg-card border border-border px-3 py-2 shadow-card"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about your money…"
              className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground py-2"
              disabled={isStreaming}
            />
            <button type="button" aria-label="Voice input" className="h-9 w-9 grid place-items-center rounded-xl text-muted-foreground hover:text-primary transition-smooth">
              <Mic className="h-4 w-4" />
            </button>
            <button
              type="submit"
              disabled={!input.trim() || isStreaming}
              aria-label="Send message"
              className="h-9 w-9 grid place-items-center rounded-xl bg-primary text-primary-foreground disabled:opacity-40 hover:bg-primary/90 transition-smooth"
            >
              <SendHorizonal className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </AppShell>
  );
};

export default Chat;
