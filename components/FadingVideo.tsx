"use client";

import React, { useRef, useEffect, useState } from "react";

interface FadingVideoProps {
  src: string | string[];
  className?: string;
  style?: React.CSSProperties;
}

export default function FadingVideo({ src, className, style }: FadingVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const animationRef = useRef<number | null>(null);
  const isFadingOutRef = useRef<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Resolve current source
  const activeSrc = Array.isArray(src) ? src[currentIndex] : src;

  // Cleanup animation frame on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Whenever source changes, reset opacity and load/play
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.style.opacity = "0";
      isFadingOutRef.current = false;
      video.load();
      video.play().catch((err) => {
        // Autoplay could be blocked in some conditions, but muted helps prevent this
        console.warn("FadingVideo: autoplay blocked or interrupted:", err);
      });
    }
  }, [activeSrc]);

  // Fade In Animation (500ms)
  const fadeIn = () => {
    const video = videoRef.current;
    if (!video) return;

    isFadingOutRef.current = false;
    const startTime = performance.now();
    const duration = 500;
    const startOpacity = parseFloat(video.style.opacity || "0");

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentOpacity = startOpacity + (1 - startOpacity) * progress;
      video.style.opacity = currentOpacity.toString();

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    animationRef.current = requestAnimationFrame(animate);
  };

  // Fade Out Animation (550ms)
  const fadeOut = (callback?: () => void) => {
    const video = videoRef.current;
    if (!video || isFadingOutRef.current) return;

    isFadingOutRef.current = true;
    const startTime = performance.now();
    const duration = 550;
    const startOpacity = parseFloat(video.style.opacity || "1");

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentOpacity = startOpacity - startOpacity * progress;
      video.style.opacity = currentOpacity.toString();

      if (progress < 1 && isFadingOutRef.current) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        if (progress >= 1) {
          isFadingOutRef.current = false;
          if (callback) callback();
        }
      }
    };

    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    animationRef.current = requestAnimationFrame(animate);
  };

  const handleLoadedData = () => {
    fadeIn();
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.duration && !isNaN(video.duration)) {
      const remaining = video.duration - video.currentTime;
      // Start fading out when remaining time <= 0.55 seconds
      if (remaining <= 0.55 && !isFadingOutRef.current) {
        fadeOut();
      }
    }
  };

  const handleEnded = () => {
    const video = videoRef.current;
    if (!video) return;

    if (Array.isArray(src)) {
      // Array of sources: cycle to next source
      isFadingOutRef.current = false;
      video.style.opacity = "0";
      setCurrentIndex((prev) => (prev + 1) % src.length);
    } else {
      // Single source: reset play and fade in again
      video.currentTime = 0;
      video.play()
        .then(() => {
          fadeIn();
        })
        .catch((err) => {
          console.warn("FadingVideo: failed to replay single video:", err);
        });
    }
  };

  return (
    <video
      ref={videoRef}
      src={activeSrc}
      className={className}
      style={{
        opacity: 0,
        transition: "opacity 0.1s ease-out-allow-discrete", // fallback if RAF is delayed
        ...style,
      }}
      autoPlay
      muted
      playsInline
      preload="auto"
      onLoadedData={handleLoadedData}
      onTimeUpdate={handleTimeUpdate}
      onEnded={handleEnded}
    />
  );
}
