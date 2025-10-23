"use client";
import Image from "next/image";
import TopMenuItem from "./TopMenuItem";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function TopMenu() {
   const [loggedIn, setLoggedIn] = useState(false);
   const router = useRouter();

   useEffect(() => {
     const token =
       typeof window !== "undefined"
         ? localStorage.getItem("venue_token")
         : null;
     setLoggedIn(Boolean(token));
     const onRoute = () => {
       const t = localStorage.getItem("venue_token");
       setLoggedIn(Boolean(t));
     };

     // listen to storage events (other tabs) and route changes
     const onStorage = (e: StorageEvent) => {
       if (e.key === "venue_token") setLoggedIn(Boolean(e.newValue));
     };

     window.addEventListener("storage", onStorage);

     // there's no simple public router event in next/navigation; re-run check on focus
     window.addEventListener("focus", onRoute);

     return () => {
       window.removeEventListener("storage", onStorage);
       window.removeEventListener("focus", onRoute);
     };
   }, []);

  function handleSignOut(e: React.MouseEvent) {
    e.preventDefault();
    try {
      localStorage.removeItem("venue_token");
      localStorage.removeItem("venue_user");
    } catch (err) {
      // ignore
    }
    // full reload to reset app state
    window.location.href = "/login";
  }

  return (
    <header className="w-full border-b border-gray-300 bg-yellow-100 fixed top-0 left-0 z-10">
      <nav className="flex items-center justify-end gap-2 px-5 py-3">
        <div className="absolute left-4 flex items-center gap-4">
          {loggedIn ? (
            <a
              href="#"
              onClick={handleSignOut}
              className="font-bold text-gray-800 no-underline hover:text-blue-600 transition-colors z-20"
            >
              Sign Out
            </a>
          ) : (
            <TopMenuItem href="/login" text="Sign In" />
          )}
          <TopMenuItem href="/mybooking" text="My Bookings" />
        </div>
        <TopMenuItem href="/booking" text="Booking" />
        <Image src="/img/logo.png" alt="Company Logo" width={30} height={30} />
      </nav>
    </header>
  );
}

