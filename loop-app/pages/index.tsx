import Link from "next/link";

export default function Home() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <section className="card">
        <h1 className="text-3xl font-bold mb-2">Loop — Side Hustle OS</h1>
        <p className="text-neutral-300">
          Launch, sell, and get paid in minutes. Create services & digital products, take payments, and grow with AI.
        </p>
        <div className="mt-4 flex gap-2">
          <Link href="/marketplace" className="btn">Explore Marketplace</Link>
          <Link href="/dashboard" className="btn">Create</Link>
        </div>
      </section>
      <section className="card space-y-2">
        <h2 className="text-xl font-semibold">What you can do</h2>
        <ul className="list-disc list-inside text-neutral-300">
          <li>Sell digital products (notes, templates, packs)</li>
          <li>Offer services (tutoring, editing, design)</li>
          <li>AI helper to write descriptions & posts</li>
          <li>Simple checkout with Stripe</li>
          <li>Team up and split revenue (schema ready)</li>
        </ul>
      </section>
    </div>
  );
}
