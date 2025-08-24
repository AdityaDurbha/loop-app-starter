import { useEffect, useState } from "react";

async function aiDescribe(title: string, bullets: string[]) {
  const res = await fetch("/api/ai/describe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, bullets }) });
  return await res.json();
}

export default function Dashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState(500);

  useEffect(() => {
    fetch("/api/products").then(r=>r.json()).then(setProducts);
  }, []);

  const create = async () => {
    if (!title) return;
    const ai = await aiDescribe(title, ["Gen Z", "high value", "instant download"]);
    const res = await fetch("/api/products", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description: desc || ai.text, priceCents: parseInt(String(price)), ownerId: "demo-owner" })
    });
    const item = await res.json();
    setProducts([item, ...products]);
    setTitle(""); setDesc(""); setPrice(500);
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card space-y-3">
        <h2 className="text-xl font-semibold">Create a product</h2>
        <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <textarea className="input h-32" placeholder="Description (leave blank to let AI help)" value={desc} onChange={e=>setDesc(e.target.value)} />
        <div>
          <label className="label">Price (cents)</label>
          <input className="input" type="number" value={price} onChange={e=>setPrice(parseInt(e.target.value || "0"))} />
        </div>
        <button className="btn" onClick={create}>Save</button>
      </div>
      <div className="card">
        <h2 className="text-xl font-semibold mb-2">Your items</h2>
        <ul className="space-y-2">
          {products.map(p => (
            <li key={p.id} className="p-3 rounded-xl bg-neutral-800 flex items-center justify-between">
              <div>
                <div className="font-semibold">{p.title}</div>
                <div className="text-sm text-neutral-400">${(p.priceCents/100).toFixed(2)}</div>
              </div>
              <a className="btn" href={`/product/${p.id}`}>View</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
