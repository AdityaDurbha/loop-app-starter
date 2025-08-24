import type { NextApiRequest, NextApiResponse } from "next";
import OpenAI from "openai";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const { title, bullets } = req.body as { title: string; bullets: string[] };
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const prompt = `Write a crisp, high-converting product description for: ${title}. Bullets: ${bullets.join(", ")}`;
  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }]
    });
    const text = completion.choices[0].message.content || "";
    res.status(200).json({ text });
  } catch (e: any) {
    res.status(200).json({ text: `AI helper (placeholder): ${title} - ${bullets.join(", ")}` });
  }
}
