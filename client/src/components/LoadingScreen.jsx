import { Heart, Sparkles } from "lucide-react";

export default function LoadingScreen({ visible }) {
  if (!visible) return null;

  return (
    <div className="loading-screen" aria-label="Loading birthday surprise">
      <div className="loading-card">
        <div className="loading-ribbon">🎀</div>
        <div className="loading-hearts">
          <Heart className="pulse-heart h1" size={22} fill="currentColor" />
          <Sparkles className="pulse-heart h2" size={24} />
          <Heart className="pulse-heart h3" size={22} fill="currentColor" />
        </div>
        <p className="loading-title">Wrapping Shreya&apos;s Surprise...</p>
        <div className="loading-bar">
          <div className="loading-bar-fill" />
        </div>
      </div>
    </div>
  );
}