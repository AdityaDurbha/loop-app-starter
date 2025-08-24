import type { NextApiRequest, NextApiResponse } from "next";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const { productId } = req.body;
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) return res.status(404).json({ error: "Not found" });

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: { name: product.title, description: product.description },
          unit_amount: product.priceCents
        },
        quantity: 1
      }
    ],
    success_url: `${process.env.NEXTAUTH_URL}/success?pid=${product.id}`,
    cancel_url: `${process.env.NEXTAUTH_URL}/product/${product.id}`
  });

  res.status(200).json({ id: session.id, url: session.url });
}
