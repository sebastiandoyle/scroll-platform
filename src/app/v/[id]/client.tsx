"use client";

import { useState, useEffect } from "react";
import VideoFeed from "@/components/VideoFeed";
import AgeGate from "@/components/AgeGate";

interface VideoPageClientProps {
  startIndex: number;
}

export default function VideoPageClient({ startIndex }: VideoPageClientProps) {
  const [ageVerified, setAgeVerified] = useState<boolean | null>(null);

  useEffect(() => {
    const verified = localStorage.getItem("age_verified") === "true";
    setAgeVerified(verified);
  }, []);

  if (ageVerified === null) {
    return <div className="h-[100dvh] w-full bg-black" />;
  }

  if (!ageVerified) {
    return <AgeGate onVerified={() => setAgeVerified(true)} />;
  }

  return <VideoFeed startIndex={startIndex} />;
}
