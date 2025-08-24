import { GetServerSideProps } from "next";
import { prisma } from "@/lib/prisma";

export default function Profile({ user, products }: any) {
  return (
    <div className="space-y-4">
      <div className="card">
        <h1 className="text-2xl font-bold">@{user.handle}</h1>
        <p className="text-neutral-300">{user.bio || "New to Loop"}</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p: any) => (
          <a key={p.id} href={`/product/${p.id}`} className="card block">
            <h3 className="font-semibold">{p.title}</h3>
            <div className="mt-2 text-lg">${(p.priceCents/100).toFixed(2)}</div>
          </a>
        ))}
      </div>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const handle = ctx.params?.handle as string;
  const user = await prisma.user.findUnique({ where: { handle } });
  if (!user) return { notFound: true };
  const products = await prisma.product.findMany({ where: { ownerId: user.id }, orderBy: { createdAt: "desc" } });
  return { props: { user: JSON.parse(JSON.stringify(user)), products: JSON.parse(JSON.stringify(products)) } };
};
