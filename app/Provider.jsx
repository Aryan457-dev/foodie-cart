"use client";
import React from "react";
import Header from "./_components/Header";
import { useUser } from "@clerk/nextjs"; 

function Provider({ children }) {
  const { isSignedIn } = useUser();

  return (
    <div>
      {isSignedIn && <Header />}
      {children}
    </div>
  );
}

export default Provider;
