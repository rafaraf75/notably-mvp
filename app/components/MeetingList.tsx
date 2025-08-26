"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Meeting = {
  id: string;
  title: string;
  created_at: string;
  status: string;
};

export default function MeetingList() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);

  async function fetchMeetings() {
    const res = await fetch("/api/meetings/list");
    const data = await res.json();
    setMeetings(data);
  }

  useEffect(() => {
    fetchMeetings();
  }, []);

  return (
    <div className="mt-6 flex flex-col gap-3">
      {meetings.length === 0 && <p>Brak spotkań</p>}
      {meetings.map((m) => (
        <div
          key={m.id}
          className="border p-3 rounded-xl flex justify-between items-center hover:shadow"
        >
          <div>
            <h3 className="font-bold">{m.title}</h3>
            <p className="text-sm text-gray-500">
              {new Date(m.created_at).toLocaleString()} — {m.status}
            </p>
          </div>
          <Link href={`/meetings/${m.id}`} className="text-blue-600 hover:underline">
            Podgląd
          </Link>
        </div>
      ))}
    </div>
  );
}
