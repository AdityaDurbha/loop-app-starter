import type { AppProps } from "next/app";
import "@/styles/globals.css";
import { SessionProvider } from "next-auth/react";
import Nav from "@/components/Nav";

export default function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  return (
    <SessionProvider session={session}>
      <Nav />
      <main className="max-w-5xl mx-auto p-6">
        <Component {...pageProps} />
      </main>
    </SessionProvider>
  );
}
