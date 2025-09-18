"use client";
import {
  IconClipboard,
  IconClipboardCheckFilled,
  IconHeart,
  IconHeartFilled,
} from "@tabler/icons-react";
import { useState, useEffect } from "react";

type Excuse = {
  title: string;
  text: string;
};

const HomePage = () => {
  const [excuses, setExcuses] = useState<Excuse[]>([]);
  const [randomExcuse, setRandomExcuse] = useState<Excuse | null>(null);
  const [savedExcuses, setSavedExcuses] = useState<Excuse[]>([]);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    const saved = localStorage.getItem("savedExcuses");
    if (saved) setSavedExcuses(JSON.parse(saved));
  }, []);

  useEffect(() => {
    fetch("/api/excuses")
      .then((res) => res.json())
      .then((data: Excuse[]) => setExcuses(data));
  }, []);

  const getRandomExcuse = () => {
    if (excuses.length === 0) return;
    const random = excuses[Math.floor(Math.random() * excuses.length)];
    setRandomExcuse(random);
  };

  const toggleSave = (excuse: Excuse) => {
    let updated: Excuse[] | undefined;

    const isSaved = savedExcuses.some((e) => e.title === excuse.title);

    if (isSaved) {
      updated = savedExcuses.filter((e) => e.title !== excuse.title);
    } else {
      updated = [...savedExcuses, excuse];
    }

    setSavedExcuses(updated || []);
    localStorage.setItem("savedExcuses", JSON.stringify(updated));
  };

  const handleCopy = async (excuse: Excuse) => {
    try {
      await navigator.clipboard.writeText(excuse.text);
      setCopied(true);

      // reset after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  const isSaved = (excuse: Excuse) =>
    savedExcuses?.some((e) => e.title === excuse.title);

  return (
    <div className="flex-1 flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold text-emerald-300 mb-6">ExcusePedia</h1>
      <p className="text-zinc-200 mb-8 text-xl">
        Because everyone needs a reason.
      </p>

      {randomExcuse && (
        <div className="px-10 py-5 lg:max-w-[45%] max-w-[90%] flex flex-col gap-4 justify-center items-center rounded-2xl text-zinc-900 border-4 border-b-emerald-500 border-r-emerald-500 border-t-emerald-200 border-l-emerald-200 bg-emerald-300 hover:shadow-[0_8px_20px_rgba(0,0,0,0.15)] transition-shadow duration-200">
          <h3 className="text-2xl font-semibold text-emerald-900">
            {randomExcuse.title}
          </h3>
          <p className="opacity-90 text-xl break-words text-center">
            {randomExcuse.text}
          </p>
          <div className="flex justify-between w-[110%]">
            <div className="relative group inline-block">
              <button
                onClick={() => handleCopy(randomExcuse)}
                className="cursor-pointer hover:opacity-80 border-2 border-emerald-800 p-2 rounded-full flex justify-center items-center transition-opacity duration-300 text-emerald-800"
              >
                {copied ? <IconClipboardCheckFilled /> : <IconClipboard />}
              </button>
              <span className="absolute top-full left-1/2 -translate-x-1/2 whitespace-nowrap bg-emerald-800 border-2 border-emerald-500 text-white text-sm rounded-full mt-2 px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity">
                Copy To Clipboard
              </span>
            </div>

            <div className="relative group inline-block">
              <button
                onClick={() => toggleSave(randomExcuse)}
                className={`cursor-pointer hover:opacity-80 border-2 border-emerald-800 p-2 rounded-full flex justify-center items-center transition-opacity duration-300 ${
                  isSaved(randomExcuse) ? "text-red-500" : "text-emerald-800"
                }`}
              >
                {isSaved(randomExcuse) ? <IconHeartFilled /> : <IconHeart />}
              </button>
              <span className="absolute top-full left-1/2 -translate-x-1/2 whitespace-nowrap bg-emerald-800 border-2 border-emerald-500 text-white text-sm rounded-full mt-2 px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity">
                Like This Excuse
              </span>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={getRandomExcuse}
        className="bg-emerald-300 text-zinc-900 font-semibold px-4 py-2 rounded-lg mt-10 cursor-pointer border-4 border-b-emerald-500 border-r-emerald-500 border-t-emerald-200 border-l-emerald-200 hover:scale-105 hover:shadow-md active:scale-95 transition-transform duration-300"
      >
        {randomExcuse ? "Get Another Excuse" : "Get Excuses"}
      </button>
    </div>
  );
};

export default HomePage;
