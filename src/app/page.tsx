"use client";

import { useEffect, useState } from "react";
import "@/../public/bg.jpeg"

export default function Home() {

  const [quote, setQuote] = useState();
  const [author, setAuthor] = useState();

  const fetchQuote = async () => {
    const res = await fetch("https://api.api-ninjas.com/v1/quotes", {
      headers: {
        "X-Api-Key": "m0kl+9Jc9Klta7Iuf5Mj7A==39UvLrwFdOLZpBab"
      }
    });
    const data  = await res.json();
    setQuote(data[0]['quote']);
    setAuthor(data[0]['author']);
  }

  useEffect(() => {
    fetchQuote();
  }, [])

  return (
    <div className="flex flex-row items-center justify-center min-h-screen bg-gray-100" style={{backgroundImage: `url(/bg.jpeg)`}}>
      <div className="flex flex-col items-center justify-center gap-y-4">
        <div className="border rounded-2xl p-8 opacity-80 w-[600px] h-[300px] flex flex-col items-center justify-between bg-gray-500 text-white">
          <div className="flex flex-col items-center">
            <h1 className="font-bold text-2xl">Quote Generator</h1>
            <p className="mt-8 text-xl">{quote}</p>
          </div>
          <div className="flex flex-row justify-start items-center w-full">
            <p className="text-lg">-{author}</p>
          </div>
        </div>
        <div>
          <button className="px-3 py-2 border shadow-2xl hover:opacity-100 hover:cursor-pointer opacity-85 bg-blue-500 text-white rounded-xl" onClick={fetchQuote}>
            Generate
          </button>
        </div>
      </div>
    </div>
  );
}
