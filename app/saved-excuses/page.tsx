"use client";

import { useEffect, useState } from "react";
import {
  IconX,
  IconClipboard,
  IconClipboardCheckFilled,
} from "@tabler/icons-react";

type Excuse = {
  title: string;
  text: string;
};

const SavedExcusesPage = () => {
  const [savedExcuses, setSavedExcuses] = useState<Excuse[]>([]);
  const [copiedExcuse, setCopiedExcuse] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("savedExcuses");
    if (saved) setSavedExcuses(JSON.parse(saved));
  }, []);

  const removeExcuse = (title: string) => {
    const updated = savedExcuses.filter((e) => e.title !== title);
    setSavedExcuses(updated);
    localStorage.setItem("savedExcuses", JSON.stringify(updated));
  };

  const handleCopy = async (excuse: Excuse) => {
    try {
      await navigator.clipboard.writeText(excuse.text);
      setCopiedExcuse(excuse.title);

      // reset after 2 seconds
      setTimeout(() => setCopiedExcuse(null), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  if (savedExcuses.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-zinc-200">
        <h1 className="text-4xl font-bold mb-4">No Saved Excuses</h1>
        <p>Like an excuse to see it here!</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center p-6 gap-6">
      <h1 className="text-4xl font-bold text-emerald-300 mb-6">
        Liked Excuses
      </h1>
      {savedExcuses.map((excuse) => (
        <div
          key={excuse.title}
          className="text-zinc-900 border-4 border-b-emerald-500 border-r-emerald-500 border-t-emerald-200 border-l-emerald-200 bg-emerald-300 hover:shadow-[0_8px_20px_rgba(0,0,0,0.15)] transition-shadow duration-2000 p-4 rounded-xl w-full max-w-md flex justify-between items-center gap-2"
        >
          <div>
            <h3 className="text-2xl font-semibold">{excuse.title}</h3>
            <p className="text-lg">{excuse.text}</p>
          </div>

          <div className="flex gap-2">
            {/* Copy Button */}
            <button
              onClick={() => handleCopy(excuse)}
              className="cursor-pointer border-2 border-emerald-900 text-emerald-900 hover:bg-emerald-900 hover:text-emerald-300 p-2 rounded-full transition-colors duration-300"
              title="Copy to Clipboard"
            >
              {copiedExcuse === excuse.title ? (
                <IconClipboardCheckFilled />
              ) : (
                <IconClipboard />
              )}
            </button>

            {/* Remove Button */}
            <button
              onClick={() => removeExcuse(excuse.title)}
              className="cursor-pointer border-2 border-emerald-900 text-emerald-900 hover:bg-emerald-900 hover:text-emerald-300 p-2 rounded-full transition-colors duration-300"
              title="Remove Excuse"
            >
              <IconX size={24} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SavedExcusesPage;
