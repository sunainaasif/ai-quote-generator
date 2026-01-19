import OpenAI from "openai";

export async function POST(req) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return new Response("OpenAI API key is missing", { status: 500 });
    }

    const openai = new OpenAI({
      apiKey,
    });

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
    console.error(error);
    return new Response("Failed to generate quote", { status: 500 });
  }
}
