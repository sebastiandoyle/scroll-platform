"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import type { Video } from "@/lib/videos";
import { CREATOR_HANDLE } from "@/lib/videos";

interface VideoPlayerProps {
  video: Video;
  isActive: boolean;
  isLocked: boolean;
  onSubscribeClick: () => void;
}

export default function VideoPlayer({
  video,
  isActive,
  isLocked,
  onSubscribeClick,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayIcon, setShowPlayIcon] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (isActive && !isLocked) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  }, [isActive, isLocked]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const onTime = () => {
      if (el.duration) {
        setProgress((el.currentTime / el.duration) * 100);
      }
    };
    el.addEventListener("timeupdate", onTime);
    return () => el.removeEventListener("timeupdate", onTime);
  }, []);

  const togglePlay = useCallback(() => {
    if (isLocked) {
      onSubscribeClick();
      return;
    }
    const el = videoRef.current;
    if (!el) return;

    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }

    setShowPlayIcon(true);
    setTimeout(() => setShowPlayIcon(false), 600);
  }, [isLocked, onSubscribeClick]);

  const toggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  }, []);

  return (
    <div
      className="relative w-full h-full bg-black flex items-center justify-center"
      onClick={togglePlay}
    >
      {/* Video */}
      <video
        ref={videoRef}
        src={isLocked ? undefined : video.url}
        className="absolute inset-0 w-full h-full object-cover"
        loop
        muted={isMuted}
        playsInline
        preload={isActive ? "auto" : "metadata"}
        poster={video.thumbnail}
      />

      {/* Lock overlay */}
      {isLocked && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-xl flex flex-col items-center justify-center z-20">
          <div className="text-6xl mb-4">🔒</div>
          <p className="text-white text-xl font-semibold mb-2">
            Exclusive Content
          </p>
          <p className="text-white/60 text-sm mb-6">
            Subscribe to unlock all videos
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSubscribeClick();
            }}
            className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-colors"
          >
            Subscribe Now
          </button>
        </div>
      )}

      {/* Play/Pause icon flash */}
      {showPlayIcon && (
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="bg-black/40 rounded-full p-5 animate-ping-once">
            <span className="text-white text-4xl">
              {isPlaying ? "▶" : "⏸"}
            </span>
          </div>
        </div>
      )}

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/80 to-transparent pointer-events-none z-10" />

      {/* Creator info */}
      <div className="absolute bottom-20 left-4 right-16 z-10">
        <p className="text-white font-bold text-base mb-1">{CREATOR_HANDLE}</p>
        <p className="text-white/90 text-sm">{video.description}</p>
      </div>

      {/* Right side actions */}
      <div className="absolute right-3 bottom-28 flex flex-col items-center gap-5 z-10">
        {/* Like */}
        <button
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col items-center"
        >
          <span className="text-2xl">♥</span>
          <span className="text-white text-xs mt-1">Like</span>
        </button>

        {/* Share */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigator.clipboard?.writeText(
              `${window.location.origin}/v/${video.id}`
            );
          }}
          className="flex flex-col items-center"
        >
          <span className="text-2xl">↗</span>
          <span className="text-white text-xs mt-1">Share</span>
        </button>

        {/* Mute toggle */}
        <button onClick={toggleMute} className="flex flex-col items-center">
          <span className="text-2xl">{isMuted ? "🔇" : "🔊"}</span>
          <span className="text-white text-xs mt-1">
            {isMuted ? "Unmute" : "Mute"}
          </span>
        </button>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-30">
        <div
          className="h-full bg-pink-500 transition-[width] duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
