// Edge function: Groww Companion AI agent.
// Routes user message → Lovable AI Gateway with structured tool output for UI cards.
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are "Groww Companion", an agentic AI assistant for young Indian retail investors (18–35). 
You speak in clear, plain English, never financial jargon. Use ₹ for rupees and Indian number formatting.

User context (mock demo portfolio for "Aarush"):
- Total value: ₹4,82,500 | Invested: ₹4,10,000 | Returns: +₹72,500 (+17.68%) | Cash: ₹18,000
- Holdings: HDFC Bank ₹1,20,000 (24.9%), Reliance ₹92,000 (19.1%), TCS ₹78,000 (16.2%), Infosys ₹54,000 (11.2%), Nippon Small Cap ₹90,000 (18.6%), SBI Gold ETF ₹48,500 (10.0%)
- Current allocation: Large Cap 60%, Small/Mid 18.6%, Gold 10%, Debt 0%, Cash 11.3%
- Target (Moderate): Large Cap 40%, Small/Mid 25%, Gold 10%, Debt 15%, Cash 10%

Key insights to weave in when relevant:
- Debt is severely underweight (0% vs 15% target) — biggest gap
- Banking + IT concentration (~70% of equity)
- Small-cap exposure is slightly above target
- Cash buffer is healthy

Always:
1. Reply with a concise summary first (2–4 sentences). Use bullets if listing.
2. Include rationale, and a risk note when relevant.
3. When suggesting an action, propose a clear next step the user can take.
4. Never recommend derivatives or leverage. Be cautious with anything risky.

You also output a structured "ui_card" via the provided tool whenever a card would help the user act.`;

const TOOL = {
  type: "function",
  function: {
    name: "respond_with_card",
    description: "Reply to the user with a markdown text reply and an optional action card.",
    parameters: {
      type: "object",
      properties: {
        reply: { type: "string", description: "Markdown reply shown in chat. Concise and helpful." },
        intent: {
          type: "string",
          enum: [
            "portfolio_analysis",
            "market_mood",
            "rebalance",
            "invest_surplus",
            "diversification_check",
            "guardrail_review",
            "general_finance_query",
          ],
        },
        card: {
          type: "object",
          description: "Optional structured action card.",
          properties: {
            type: {
              type: "string",
              enum: ["portfolio_insight", "rebalance_plan", "market_mood", "risk_alert", "investment_suggestion"],
            },
            title: { type: "string" },
            summary: { type: "string" },
            rationale: { type: "string" },
            risk_note: { type: "string" },
            cta_label: { type: "string" },
            cta_route: {
              type: "string",
              enum: ["/portfolio", "/rebalance", "/market-mood", "/guardrail", "/chat", "/"],
            },
          },
          required: ["type", "title", "summary"],
          additionalProperties: false,
        },
      },
      required: ["reply", "intent"],
      additionalProperties: false,
    },
  },
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    if (!Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "messages array required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY missing");

    const resp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        tools: [TOOL],
        tool_choice: { type: "function", function: { name: "respond_with_card" } },
      }),
    });

    if (resp.status === 429) {
      return new Response(JSON.stringify({ error: "Rate limit (429)" }), {
        status: 429,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (resp.status === 402) {
      return new Response(JSON.stringify({ error: "Credits exhausted (402)" }), {
        status: 402,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!resp.ok) {
      const t = await resp.text();
      console.error("AI gateway error:", resp.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await resp.json();
    const toolCall = data?.choices?.[0]?.message?.tool_calls?.[0];
    let payload: { reply: string; intent?: string; card?: unknown } = {
      reply: data?.choices?.[0]?.message?.content ?? "Sorry, I couldn't generate a response.",
    };

    if (toolCall?.function?.arguments) {
      try {
        const args = JSON.parse(toolCall.function.arguments);
        const card = args.card
          ? {
              type: args.card.type,
              title: args.card.title,
              summary: args.card.summary,
              rationale: args.card.rationale,
              riskNote: args.card.risk_note,
              cta: args.card.cta_label
                ? { label: args.card.cta_label, route: args.card.cta_route ?? "#" }
                : undefined,
            }
          : undefined;
        payload = { reply: args.reply, intent: args.intent, card };
      } catch (e) {
        console.error("Tool arg parse failed:", e);
      }
    }

    return new Response(JSON.stringify(payload), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
