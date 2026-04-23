import { supabase } from "@/integrations/supabase/client";
import type { ChatMessage, ChatUiCard } from "./types";

export interface ChatResponse {
  reply: string;
  card?: ChatUiCard;
  intent?: string;
}

export const callChat = async (messages: ChatMessage[]): Promise<ChatResponse> => {
  const payload = messages.map((m) => ({ role: m.role, content: m.content }));
  const { data, error } = await supabase.functions.invoke("chat", { body: { messages: payload } });
  if (error) throw error;
  return data as ChatResponse;
};
