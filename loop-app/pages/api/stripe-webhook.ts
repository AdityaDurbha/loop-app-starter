import { NextApiRequest, NextApiResponse } from "next";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export const config = { api: { bodyParser: false } };

function buf(req: NextApiRequest): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const sig = req.headers["stripe-signature"] as string;
  const raw = await buf(req);
  let event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, process.env.STRIPE_WEBHOOK_SECRET as string);
  } catch (err: any) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session: any = event.data.object;
    const amount = session.amount_total;
    const description = session?.line_items?.[0]?.description;
    const metadata = session.metadata || {};
    const productId = metadata.productId || null;
    await prisma.order.create({
      data: {
        buyerId: "unknown",
        productId,
        amountCents: amount,
        stripeId: session.id
      }
    });
  }

  res.json({ received: true });
}
