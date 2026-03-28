import Anthropic from "@anthropic-ai/sdk";

const PLACEHOLDER =
  "[AI generation unavailable — configure ANTHROPIC_API_KEY]";

const isConfigured = !!process.env.ANTHROPIC_API_KEY;

let anthropic: Anthropic | null = null;

if (isConfigured) {
  anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
}

export async function generateText(prompt: string): Promise<string> {
  if (!anthropic) {
    console.warn("[Claude] ANTHROPIC_API_KEY not set — returning placeholder.");
    return PLACEHOLDER;
  }

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  const block = message.content[0];
  if (block.type !== "text") {
    return PLACEHOLDER;
  }
  return block.text;
}

export async function generateSSP(context: Record<string, unknown>): Promise<string> {
  const prompt = `You are a CMMC compliance expert. Generate a System Security Plan (SSP) section based on the following context:\n\n${JSON.stringify(context, null, 2)}\n\nProvide a professional, detailed SSP section following NIST 800-171 requirements.`;
  return generateText(prompt);
}
