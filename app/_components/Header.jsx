"use client";
import React from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

function Header() {
  return (
    <div className="flex items-center justify-between p-6 shadow-sm md:px-20">
      {/* Logo */}
      <Link href="/">
        <Image
          src="/logoipsum-386.png"
          alt="logo"
          width={50}
          height={50}
          className="cursor-pointer"
        />
      </Link>

      {/* Search bar */}
      <div className="flex p-2 bg-gray-200 border rounded-lg w-80">
        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-transparent outline-none"
        />
        <Search />
      </div>

      {/* Right side buttons */}
      <div className="flex items-center gap-5">
        {/* If signed in → Show profile */}
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>

        {/* If signed out → Show login */}
        <SignedOut>
          <Link href="/sign-in">
            <Button variant="outline">Login</Button>
          </Link>
        </SignedOut>
      </div>
    </div>
  );
}

export default Header;
