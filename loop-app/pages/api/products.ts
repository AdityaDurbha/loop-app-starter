import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    const items = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
    return res.status(200).json(items);
  }
  if (req.method === "POST") {
    const { title, description, priceCents, ownerId } = req.body;
    const item = await prisma.product.create({ data: { title, description, priceCents, ownerId } });
    return res.status(200).json(item);
  }
  res.status(405).end();
}
