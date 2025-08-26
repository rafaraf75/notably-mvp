"use client";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Home() {
  const [status, setStatus] = useState("Sprawdzam połączenie...");
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      const { data, error } = await supabase.from("ping").select("*").limit(1);
      if (error) {
        setStatus("Połączenie NIE działa: " + error.message);
        return;
      }
      setStatus("Połączenie działa ");
      setMsg(data?.[0]?.msg ?? null);
    };
    run();
  }, []);

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">Hello Supabase!</h1>
      <p className="mt-4">{status}</p>
      {msg && <p className="mt-2 text-sm opacity-70">Wartość z DB: {msg}</p>}
    </main>
  );
}
