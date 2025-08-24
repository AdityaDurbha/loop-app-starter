import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Nav() {
  const { data: session } = useSession();
  return (
    <nav className="flex items-center justify-between p-4 border-b border-white/10 sticky top-0 backdrop-blur">
      <Link href="/" className="text-xl font-bold">Loop</Link>
      <div className="flex gap-2">
        <Link href="/marketplace" className="btn">Marketplace</Link>
        <Link href="/dashboard" className="btn">Dashboard</Link>
        {session ? (
          <button className="btn" onClick={() => signOut()}>Sign out</button>
        ) : (
          <Link href="/auth/signin" className="btn">Sign in</Link>
        )}
      </div>
    </nav>
  );
}
