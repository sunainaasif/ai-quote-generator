import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  try {
    const { tone } = await req.json();

    const prompt = `Write a short ${tone} quote (1–2 sentences).`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
    });

    return Response.json({
      quote: response.choices[0].message.content,
    });
  } catch (error) {
    return new Response("Failed to generate quote", { status: 500 });
  }
}
