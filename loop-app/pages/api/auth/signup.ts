import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const { name, email, password, handle } = req.body;
  if (!email || !password || !handle) return res.status(400).json({ error: "Missing fields" });
  const passwordHash = await bcrypt.hash(password, 10);
  try {
    const user = await prisma.user.create({
      data: { name, email, passwordHash, handle }
    });
    res.status(200).json({ ok: true, userId: user.id });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
}
