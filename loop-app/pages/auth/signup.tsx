import { FormEvent, useState } from "react";
import { useRouter } from "next/router";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [handle, setHandle] = useState("");
  const [name, setName] = useState("");
  const router = useRouter();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, handle })
    });
    if (res.ok) router.push("/auth/signin");
    else alert("Sign up failed");
  };

  return (
    <div className="card max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create your Loop account</h1>
      <form className="space-y-3" onSubmit={submit}>
        <div><label className="label">Handle</label><input className="input" value={handle} onChange={e=>setHandle(e.target.value)} placeholder="yourname" /></div>
        <div><label className="label">Name</label><input className="input" value={name} onChange={e=>setName(e.target.value)} /></div>
        <div><label className="label">Email</label><input className="input" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><label className="label">Password</label><input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <button className="btn w-full">Sign up</button>
      </form>
    </div>
  );
}
