import { NextResponse } from "next/server";

type GenerateCardResponse = {
  templateId: "finance" | "weather" | "crypto" | "fitness";
};

export async function POST(req: Request) {
  const body = await req.json();
  const prompt: string = body.prompt ?? "";

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing OPENAI_API_KEY" },
      { status: 500 }
    );
  }

  const systemPrompt = `
You are a classifier. For each user prompt, choose ONE of:
- finance
- weather
- crypto
- fitness

Respond with ONLY the id, nothing else.
  `.trim();

  const userPrompt = `User prompt: "${prompt}"`;

  const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0,
    }),
  });

  if (!openaiRes.ok) {
    const errorText = await openaiRes.text();
    console.error("OpenAI error:", errorText);
    return NextResponse.json(
      { error: "OpenAI request failed" },
      { status: 500 }
    );
  }

  const data = await openaiRes.json();
  const choice = data.choices?.[0]?.message?.content?.trim() ?? "finance";

  const allowed = ["finance", "weather", "crypto", "fitness"] as const;
  const templateId = allowed.includes(choice as any)
    ? (choice as GenerateCardResponse["templateId"])
    : "finance";

  const response: GenerateCardResponse = { templateId };
  return NextResponse.json(response);
}
