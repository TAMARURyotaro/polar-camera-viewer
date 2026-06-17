"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [time, setTime] = useState("loading...");
  const [imageUrl, setImageUrl] =
  useState("http://localhost:8000/test-image");
  const [fps, setFps] = useState(0);
  const [mode, setMode] = useState("raw");
  const [running, setRunning] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

 const saveImage = async () => {
  const response = await fetch(imageUrl);
  const blob = await response.blob();

  const url = window.URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `polar_${Date.now()}.jpg`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(url);
};

useEffect(() => {
  const updateTime = () => {
    fetch("http://localhost:8000/time")
      .then((res) => res.json())
      .then((data) => {
        setTime(data.time);
      });

    fetch("http://localhost:8000/status")
      .then((res) => res.json())
      .then((data) => {
        setFps(data.fps);

        setImageUrl(
          `http://localhost:8000/test-image?t=${Date.now()}`
        );
      });
  };

  if (running) {
    updateTime();
  }

  const interval = setInterval(() => {
    if (running) {
      updateTime();
    }
  }, 1000);

  return () => clearInterval(interval);
}, [running]);

  return (
  <main className="min-h-screen p-4 max-w-7xl mx-auto">

    <h1 className="mb-6 text-4xl font-bold">
      Polar Camera Viewer
    </h1>

    <div className="flex gap-2 mb-6">
      <button
        onClick={() => {
          setMode("raw");
          setExpanded(null);
        }}
        className={`px-4 py-2 rounded border ${
          mode === "raw"
            ? "bg-blue-500 text-white"
            : "bg-white text-black"
        }`}
      >
        Raw
      </button>

      <button
        onClick={() => {
          setMode("dolp");
          setExpanded(null);
        }}
        className={`px-4 py-2 rounded border ${
          mode === "dolp"
            ? "bg-blue-500 text-white"
            : "bg-white text-black"
        }`}
      >
        DoLP
      </button>

      <button
        onClick={() => {
          setMode("aolp");
          setExpanded(null);
        }}
        className={`px-4 py-2 rounded border ${
          mode === "aolp"
            ? "bg-blue-500 text-white"
            : "bg-white text-black"
        }`}
      >
        AoLP
      </button>
    </div>

    {mode === "raw" && !expanded && (
      <div className="grid grid-cols-2 gap-2">

        <div>
          <h2 className="font-bold mb-1">0°</h2>
          <img
            src={imageUrl}
            alt="0"
            onClick={() => setExpanded("0")}
            className="cursor-pointer w-full border rounded"
          />
        </div>

        <div>
          <h2 className="font-bold mb-1">45°</h2>
          <img
            src={imageUrl}
            alt="45"
            onClick={() => setExpanded("45")}
            className="cursor-pointer w-full border rounded"
          />
        </div>

        <div>
          <h2 className="font-bold mb-1">90°</h2>
          <img
            src={imageUrl}
            alt="90"
            onClick={() => setExpanded("90")}
            className="cursor-pointer w-full border rounded"
          />
        </div>

        <div>
          <h2 className="font-bold mb-1">135°</h2>
          <img
            src={imageUrl}
            alt="135"
            onClick={() => setExpanded("135")}
            className="cursor-pointer w-full border rounded"
          />
        </div>

      </div>
    )}

    {mode === "raw" && expanded && (
      <div>

        <h2 className="text-2xl font-bold mb-2">
          {expanded}°
        </h2>

        <img
          src={imageUrl}
          alt={expanded}
          className="w-full border rounded"
        />

        <button
          onClick={() => setExpanded(null)}
          className="mt-4 border px-4 py-2 rounded"
        >
          ← Back
        </button>

      </div>
    )}

    {mode === "dolp" && (
      <div className="flex justify-center">
        <img
          src={imageUrl}
          alt="DoLP"
          className="w-full border rounded"
        />
      </div>
    )}

    {mode === "aolp" && (
      <div className="flex justify-center">
        <img
          src={imageUrl}
          alt="AoLP"
          className="w-full border rounded"
        />
      </div>
    )}

    <div className="mt-4 flex justify-between items-center">

      <div>
        <p>FPS : {fps}</p>
      </div>

      <div className="flex gap-2">

    <button
  onClick={() => setRunning(true)}
  className={`border px-4 py-2 rounded ${
    running
      ? "bg-green-500 text-white"
      : "bg-white text-black"
  }`}
>
  ▶
</button>

<button
  onClick={() => setRunning(false)}
  className={`border px-4 py-2 rounded ${
    !running
      ? "bg-red-500 text-white"
      : "bg-white text-black"
  }`}
>
  ⏸
</button>

<button
  onClick={saveImage}
  className="border px-4 py-2 rounded"
>
  ⤓
</button>

      </div>

    </div>

  </main>
);
}