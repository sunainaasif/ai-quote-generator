"use client";

import { useState } from "react";

export default function Home() {
  const [quote, setQuote] = useState("");
  const [tone, setTone] = useState("Motivational");
  const [loading, setLoading] = useState(false);

  const generateQuote = async () => {
    setLoading(true);
    setQuote("");

    const res = await fetch("/api/generateQuote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tone }),
    });

    const data = await res.json();
    setQuote(data.quote);
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex justify-center bg-white pt-20">
      <div className="w-[500px] space-y-6">
        {/* Heading */}
        <h1 className="text-3xl font-normal text-center text-black">
          AI Quote Generator
        </h1>

        {/* Dropdown */}
        <select
          className="w-full border border-gray-300 rounded-md px-3 py-3 text-base focus:outline-none"
          value={tone}
          onChange={(e) => setTone(e.target.value)}
        >
          <option>Motivational</option>
          <option>Inspirational</option>
          <option>Funny</option>
        </select>

        {/* Button */}
        <button
          onClick={generateQuote}
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded-md text-base font-medium hover:bg-gray-900 transition disabled:opacity-60"
        >
          {loading ? "Generating..." : "Generate Quote"}
        </button>

        {/* Quote Box */}
        <textarea
          className="w-full h-40 border border-gray-300 rounded-md p-4 text-base resize-none focus:outline-none"
          value={quote}
          readOnly
          placeholder="Your generated quote will appear here..."
        />
      </div>
    </main>
  );
}
