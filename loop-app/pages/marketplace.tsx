import useSWR from "swr";
const fetcher = (url: string) => fetch(url).then(r=>r.json());

export default function Marketplace() {
  const { data } = useSWR("/api/products", fetcher);
  const items = data || [];
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((p: any) => (
        <a key={p.id} href={`/product/${p.id}`} className="card block">
          <h3 className="font-semibold">{p.title}</h3>
          <p className="text-sm text-neutral-400 line-clamp-3">{p.description}</p>
          <div className="mt-2 text-lg">${(p.priceCents/100).toFixed(2)}</div>
        </a>
      ))}
      {items.length === 0 && (
        <div className="col-span-full text-neutral-400">No items yet — create one in your dashboard.</div>
      )}
    </div>
  );
}
