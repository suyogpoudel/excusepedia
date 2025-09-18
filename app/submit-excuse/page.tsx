"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Excuse = {
  title: string;
  text: string;
};

const SubmitExcuse = () => {
  const [title, setTitle] = useState<string>("");
  const [text, setText] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !text) {
      setMessage("Both title and text are required.");
      setMessageType("error");
      setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 5000);
    }

    try {
      const res = await fetch("/api/excuses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title,
          text: text,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(
          "Excuse submitted succesfully. Redirecting to homepage in 5 seconds...."
        );
        setTitle("");
        setText("");

        setTimeout(() => {
          router.push("/"); // or "/excuses"
        }, 5000);
      } else {
        setMessage(data.error || "Something went wrong!");
        setMessageType("error");
      }

      setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 5000);
    } catch (err) {
      setMessage("Error submitting excuse.");
      setMessageType("error");
      setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 5000);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center py-10">
      <h1 className="text-3xl mb-10 text-emerald-300 text-center font-semibold">
        Submit An Excuse
      </h1>
      <form
        onSubmit={handleSubmit}
        className="border-4 border-b-emerald-500 border-r-emerald-500 border-t-emerald-200 border-l-emerald-200 w-[90%] md:w-[70%] lg:w-[35%]  px-4 py-8 lg:px-10  lg:py-5 rounded-3xl flex flex-col gap-6"
      >
        <h3 className="text-2xl mb-4 text-emerald-300 text-center font-semibold opacity-90">
          Excuse
        </h3>
        <div className="flex flex-col gap-1">
          <label htmlFor="title" className="px-3 opacity-80">
            Title<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter a valid title"
            className="rounded-lg border-2 text-xl border-emerald-300 px-6 py-3 w-full"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="title" className="px-3 opacity-80">
            Title<span className="text-red-500">*</span>
          </label>
          <textarea
            id="title"
            required
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter a valid title"
            className="rounded-lg border-2 text-xl border-emerald-300 px-6 py-3 w-full"
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-emerald-300 text-zinc-900 font-semibold px-4 py-2 rounded-lg cursor-pointer border-4 border-b-emerald-500 border-r-emerald-500 border-t-emerald-200 border-l-emerald-200 hover:scale-105 hover:shadow-md active:scale-95 transition-transform duration-300 w-[50%] m-auto"
        >
          Submit
        </button>
      </form>
      {message && (
        <p
          className={`mt-4 ${
            messageType === "error" ? "text-red-500" : "text-emerald-300"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default SubmitExcuse;
