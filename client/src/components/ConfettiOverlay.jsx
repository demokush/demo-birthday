import { useEffect, useState } from "react";

const COLORS = ["#ff85b3", "#ffb3d1", "#c89bff", "#ffd166", "#ff9ec4", "#b8e0d2"];
const EMOJIS = ["🎀", "💗", "✨", "🎉", "🌸"];

export default function ConfettiOverlay({ burstKey }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (!burstKey) return;

    const batch = Array.from({ length: 42 }, (_, idx) => {
      const isEmoji = idx % 4 === 0;
      return {
        id: `${burstKey}-${idx}`,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 0.35}s`,
        duration: `${2.2 + Math.random() * 1.4}s`,
        drift: `${(Math.random() - 0.5) * 160}px`,
        color: COLORS[idx % COLORS.length],
        emoji: EMOJIS[idx % EMOJIS.length],
        isEmoji
      };
    });

    setPieces(batch);
    const timer = window.setTimeout(() => setPieces([]), 3800);
    return () => window.clearTimeout(timer);
  }, [burstKey]);

  if (pieces.length === 0) return null;

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`confetti-piece ${p.isEmoji ? "emoji-piece" : "ribbon-piece"}`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            "--drift": p.drift,
            backgroundColor: p.isEmoji ? "transparent" : p.color
          }}
        >
          {p.isEmoji ? p.emoji : ""}
        </span>
      ))}
    </div>
  );
}