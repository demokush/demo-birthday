import React from "react";

export default function LoadingScreen({ isVisible }) {
  if (!isVisible) return null;

  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-card">
        <div className="loading-gift" aria-hidden="true">
          🎁
        </div>
        <h2 className="loading-title">Wrapping Shreya&apos;s Birthday Surprise...</h2>
        <p className="loading-subtitle">Adding extra pastel pink, sparkles &amp; smiles 🎀</p>
        <div className="loading-dots" aria-hidden="true">
          <span>💗</span>
          <span>✨</span>
          <span>🎂</span>
        </div>
      </div>
    </div>
  );
}