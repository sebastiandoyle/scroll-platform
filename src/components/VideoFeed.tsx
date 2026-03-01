"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import VideoPlayer from "./VideoPlayer";
import SubscriptionWall from "./SubscriptionWall";
import { videos, FREE_VIDEO_LIMIT } from "@/lib/videos";

interface VideoFeedProps {
  startIndex?: number;
}

export default function VideoFeed({ startIndex = 0 }: VideoFeedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(startIndex);
  const [showSubscribe, setShowSubscribe] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Check subscription status
  useEffect(() => {
    const sub = localStorage.getItem("subscribed");
    if (sub === "true") setIsSubscribed(true);
  }, []);

  // Intersection Observer for active video detection
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const idx = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      {
        root: container,
        threshold: 0.5,
      }
    );

    const items = container.querySelectorAll("[data-index]");
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  // Scroll to start index on mount
  useEffect(() => {
    if (startIndex > 0 && containerRef.current) {
      const target = containerRef.current.querySelector(
        `[data-index="${startIndex}"]`
      );
      target?.scrollIntoView({ behavior: "instant" });
    }
  }, [startIndex]);

  const handleSubscribeClick = useCallback(() => {
    setShowSubscribe(true);
  }, []);

  const handleSubscribed = useCallback(() => {
    setIsSubscribed(true);
    setShowSubscribe(false);
    localStorage.setItem("subscribed", "true");
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="h-[100dvh] w-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
      >
        {videos.map((video, index) => {
          const isLocked =
            !isSubscribed && !video.isFree && index >= FREE_VIDEO_LIMIT;

          return (
            <div
              key={video.id}
              data-index={index}
              className="h-[100dvh] w-full snap-start snap-always"
            >
              <VideoPlayer
                video={video}
                isActive={activeIndex === index}
                isLocked={isLocked}
                onSubscribeClick={handleSubscribeClick}
              />
            </div>
          );
        })}
      </div>

      {showSubscribe && (
        <SubscriptionWall
          onClose={() => setShowSubscribe(false)}
          onSubscribed={handleSubscribed}
        />
      )}
    </>
  );
}
