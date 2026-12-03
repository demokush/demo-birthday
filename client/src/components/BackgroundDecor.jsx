import React, { useEffect, useState } from "react";

const FLOATING_ITEMS = [
  { id: 1, icon: "💗", left: "6%", delay: "0s", duration: "14s", size: "1.2rem" },
  { id: 2, icon: "✨", left: "15%", delay: "3s", duration: "12s", size: "1.1rem" },
  { id: 3, icon: "🎀", left: "26%", delay: "6s", duration: "16s", size: "1.3rem" },
  { id: 4, icon: "🌸", left: "38%", delay: "1.5s", duration: "13s", size: "1.2rem" },
  { id: 5, icon: "⭐", left: "52%", delay: "4.5s", duration: "15s", size: "1.1rem" },
  { id: 6, icon: "💕", left: "65%", delay: "2s", duration: "14s", size: "1.25rem" },
  { id: 7, icon: "🎀", left: "78%", delay: "5s", duration: "17s", size: "1.3rem" },
  { id: 8, icon: "✨", left: "88%", delay: "1s", duration: "11s", size: "1.1rem" },
  { id: 9, icon: "💖", left: "94%", delay: "7s", duration: "15s", size: "1.2rem" },
];

const SPARKLE_ICONS = ["✨", "💗", "🌸", "⭐", "🎀"];

export default function BackgroundDecor() {
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    // Only enable cursor sparkle trail on desktop/mouse devices
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    let lastSpawn = 0;

    const handleMouseMove = (e) => {
      const now = Date.now();
      // Throttle sparkle creation to every 90ms so it feels smooth and subtle
      if (now - lastSpawn < 90) return;
      lastSpawn = now;

      const newSparkle = {
        id: `${now}-${Math.random()}`,
        x: e.clientX,
        y: e.clientY,
        icon: SPARKLE_ICONS[Math.floor(Math.random() * SPARKLE_ICONS.length)],
      };

      setSparkles((prev) => [...prev.slice(-14), newSparkle]);

      // Remove sparkle after its fade animation finishes
      setTimeout(() => {
        setSparkles((prev) => prev.filter((item) => item.id !== newSparkle.id));
      }, 750);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Subtle floating hearts, stars, and ribbons in the background */}
      <div className="floating-decor-layer" aria-hidden="true">
        {FLOATING_ITEMS.map((item) => (
          <span
            key={item.id}
            className="floating-item"
            style={{
              left: item.left,
              animationDelay: item.delay,
              animationDuration: item.duration,
              fontSize: item.size,
            }}
          >
            {item.icon}
          </span>
        ))}
      </div>

      {/* Cute desktop cursor trail */}
      <div className="cursor-trail-layer" aria-hidden="true">
        {sparkles.map((sparkle) => (
          <span
            key={sparkle.id}
            className="cursor-sparkle"
            style={{
              left: `${sparkle.x}px`,
              top: `${sparkle.y}px`,
            }}
          >
            {sparkle.icon}
          </span>
        ))}
      </div>
    </>
  );
}