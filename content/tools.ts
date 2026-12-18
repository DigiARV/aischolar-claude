/** Tools shown as logos (files in /public/logos). Logos only identify the tools taught. */
export const tools = [
  { name: "ChatGPT", file: "openai" },
  { name: "Claude", file: "claude" },
  { name: "Gemini", file: "gemini" },
  { name: "Perplexity", file: "perplexity" },
  { name: "NotebookLM", file: "notebooklm" },
  { name: "Microsoft Copilot", file: "copilot" },
  { name: "n8n", file: "n8n" },
  { name: "Make", file: "make" },
  { name: "Notion", file: "notion" },
  { name: "Midjourney", file: "midjourney" },
  { name: "ElevenLabs", file: "elevenlabs" },
  { name: "CapCut", file: "capcut" },
  { name: "DeepSeek", file: "deepseek" },
  { name: "Meta AI", file: "meta" },
  { name: "Lovable", file: "lovable" },
  { name: "Suno", file: "suno" },
  { name: "Kling", file: "kling" },
] as const;

/** Rotating "With AI you can ..." phrases beside the tool shelf. */
export const useCases = [
  "write emails in minutes",
  "plan your week",
  "make reels faster",
  "research in half the time",
  "automate follow-ups",
  "win more clients",
  "prepare for interviews",
  "build simple AI assistants",
];
