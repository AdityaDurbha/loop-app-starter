import { GetServerSideProps } from "next";
import { prisma } from "@/lib/prisma";
import { useState } from "react";

export default function ProductPage({ product }: any) {
  const [loading, setLoading] = useState(false);
  const buy = async () => {
    setLoading(true);
    const res = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ productId: product.id }) });
    const data = await res.json();
    window.location.href = data.url;
  };
  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold">{product.title}</h1>
      <p className="text-neutral-300 mt-2">{product.description}</p>
      <div className="mt-4 text-2xl font-semibold">${(product.priceCents/100).toFixed(2)}</div>
      <button className="btn mt-4" onClick={buy} disabled={loading}>{loading ? "Redirecting..." : "Buy now"}</button>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const id = ctx.params?.id as string;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return { notFound: true };
  return { props: { product: JSON.parse(JSON.stringify(product)) } };
};
