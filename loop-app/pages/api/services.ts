import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    const items = await prisma.service.findMany({ orderBy: { createdAt: "desc" } });
    return res.status(200).json(items);
  }
  if (req.method === "POST") {
    const { title, description, hourlyRateCents, ownerId } = req.body;
    const item = await prisma.service.create({ data: { title, description, hourlyRateCents, ownerId } });
    return res.status(200).json(item);
  }
  res.status(405).end();
}
