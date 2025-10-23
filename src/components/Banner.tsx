"use client";
import Image from "next/image";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";


export default function Banner() {
  const { data: session } = useSession();
  let localUser: any = null;
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem("venue_user");
      if (raw) localUser = JSON.parse(raw);
    } catch (e) {
    }
  }
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    "/img/cover.jpg",
    "/img/cover2.jpg",
    "/img/cover3.jpg",
    "/img/cover4.jpg",
  ];

  const handleImageChange = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <div
      className="w-full h-96 relative overflow-hidden"
      onClick={handleImageChange}
    >
      <div className="absolute top-0 left-0 w-full h-full">
        <Image
          src={images[currentImageIndex]}
          alt="Banner"
          layout="fill"
          objectFit="cover"
          priority
        />
      </div>
      <div
        className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center z-10 text-white"
        style={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)" }}
      >
        <h1 className="text-4xl md:text-5xl font-bold">
          {"where every event finds its venue"}
        </h1>
        <p className="text-lg md:text-xl mt-2">
          {"fell free to join our event"}
        </p>
        {(session && session.user) || localUser ? (
          <div className="absolute top-4 right-4 text-white z-30">
            Welcome {session?.user?.name || localUser?.name}
          </div>
        ) : null}
        <button
          onClick={(e) => {
            e.stopPropagation();
            router.push("/venue");
          }}
          className="absolute bottom-4 right-4 bg-gray-800 text-white py-2 px-4 rounded-full hover:bg-gray-700 transition-colors z-20"
        >
          <Link href="/venue">Select Venue</Link>
        </button>
      </div>
    </div>
  );
}
