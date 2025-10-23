"use client";
import React, { useState } from "react";
import VideoPlayer from "./VideoPlayer";
import useWindowListener from "@/hooks/useWindowListener";

export default function PromoteCard() {
  const [isPlaying, setIsPlaying] = useState(true);

  useWindowListener("contextmenu", (e) => {
    e.preventDefault();
  });

  return (
    <div className="items-center justify-center rounded-lg shadow-lg mx-auto text-center bg-gray-100 flex flex-row hover:shadow-2xl max-w-2xl">
      <div className="w-2/3">
        {" "}
        <VideoPlayer vdoSrc="/vdo/venue.mp4" isPlaying={isPlaying} />
      </div>
      <div className="flex flex-col m-5 text-gray-800 w-1/3">
        {" "}
        <h1 className="text-xl font-bold">Venue</h1>
        <button
          className="mt-3 bg-blue-500 text-white rounded-md p-2"
          onClick={() => {
            setIsPlaying(!isPlaying);
          }}
        >
          {isPlaying ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}
