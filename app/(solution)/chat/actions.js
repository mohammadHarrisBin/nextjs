'use server';
import Anthropic from "@anthropic-ai/sdk";

// Set ANTHROPIC_MODEL to override. The old claude-3-5-sonnet-20240620 id is retired.
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-5";

// Reply used when there is no key, or when the API call fails.
// Keeps the chat usable so the workspace can be tried without a key.
const demoReply = (prompt) => {
  const text = String(prompt || "").trim();
  const what = text ? `“${text.slice(0, 90)}${text.length > 90 ? "…" : ""}”` : "that";
  return {
    id: "msg_akira_demo",
    type: "message",
    role: "assistant",
    model: "akira-demo",
    stop_reason: "end_turn",
    demo: true,
    content: [
      {
        type: "text",
        text:
          `Akira is in demo mode, so no live model answered this message.\n\n` +
          `You asked: ${what}\n\n` +
          `Add ANTHROPIC_API_KEY to the environment (and optionally ANTHROPIC_MODEL) to get real replies. ` +
          `History, settings and suggested tasks work without a key.`,
      },
    ],
  };
};

export const AkiraGenerateResponse = async (prompt) => {
  const text = String(prompt || "").trim();
  if (!text) return demoReply("");
  if (!process.env.ANTHROPIC_API_KEY) return demoReply(text);

  try {
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const msg = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 1000,
      temperature: 0,
      messages: [
        {
          role: "user",
          content: [{ type: "text", text }],
        },
      ],
    });
    return msg;
  } catch (error) {
    console.error("Anthropic call failed, using demo reply:", error.message);
    return demoReply(text);
  }
};
