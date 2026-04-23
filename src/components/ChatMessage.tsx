import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { ArrowRight, Sparkles } from "lucide-react";
import type { ChatMessage as ChatMessageType } from "@/lib/types";
import { Link } from "react-router-dom";

interface ChatMessageProps {
  message: ChatMessageType;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-end px-5"
      >
        <div className="max-w-[80%] rounded-2xl rounded-tr-sm px-4 py-2.5 bg-primary text-primary-foreground text-sm leading-relaxed shadow-card">
          {message.content}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-2.5 px-5"
    >
      <div className="h-8 w-8 rounded-full grid place-items-center bg-primary-soft text-primary shrink-0 mt-1">
        <Sparkles className="h-4 w-4" />
      </div>
      <div className="flex-1 max-w-[85%] space-y-2">
        <div className="rounded-2xl rounded-tl-sm px-4 py-3 bg-card border border-border text-sm leading-relaxed text-foreground">
          <div className="prose prose-sm max-w-none prose-p:my-1 prose-headings:my-2 dark:prose-invert">
            <ReactMarkdown>{message.content || "…"}</ReactMarkdown>
          </div>
        </div>
        {message.card && (
          <div className="rounded-2xl p-4 bg-gradient-to-br from-primary-soft to-card border border-primary/20">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">{message.card.type.replace(/_/g, " ")}</p>
            <h4 className="font-display text-sm font-semibold text-foreground mt-1">{message.card.title}</h4>
            <p className="text-xs text-muted-foreground mt-1.5">{message.card.summary}</p>
            {message.card.rationale && (
              <p className="text-xs text-foreground/80 mt-2"><span className="font-semibold">Why: </span>{message.card.rationale}</p>
            )}
            {message.card.riskNote && (
              <p className="text-xs text-warning mt-2"><span className="font-semibold">Risk note: </span>{message.card.riskNote}</p>
            )}
            {message.card.cta && (
              <Link
                to={message.card.cta.route ?? "#"}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary"
              >
                {message.card.cta.label} <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};
