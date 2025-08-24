import { getCsrfToken, signIn } from "next-auth/react";
import { GetServerSideProps } from "next";
import Link from "next/link";
import { FormEvent, useState } from "react";

export default function SignIn({ csrfToken }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div className="card max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Sign in</h1>
      <form className="space-y-3" onSubmit={(e: FormEvent) => {
        e.preventDefault();
        signIn("credentials", { email, password, callbackUrl: "/dashboard" });
      }}>
        <input name="csrfToken" type="hidden" defaultValue={csrfToken} />
        <div>
          <label className="label">Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button className="btn w-full">Sign in</button>
      </form>
      <p className="text-sm mt-3 text-neutral-400">No account? <Link className="underline" href="/auth/signup">Sign up</Link></p>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  return { props: { csrfToken: await getCsrfToken(context) } };
};
