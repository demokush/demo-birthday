import { useState } from "react";
import { Flame, Sparkles, Wind } from "lucide-react";

const INITIAL_CANDLES = [true, true, true, true, true];

export default function BirthdayCake({ onAllBlownOut }) {
  const [litCandles, setLitCandles] = useState(INITIAL_CANDLES);
  const litCount = litCandles.filter(Boolean).length;

  const vibratePhone = (pattern) => {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  };

  const toggleCandle = (index) => {
    setLitCandles((prev) => {
      const wasLit = prev[index];
      const updated = prev.map((isLit, i) => (i === index ? !isLit : isLit));
      const remaining = updated.filter(Boolean).length;

      if (wasLit) {
        vibratePhone(35);
      }

      if (remaining === 0 && onAllBlownOut) {
        vibratePhone([60, 40, 120]);
        onAllBlownOut();
      }
      return updated;
    });
  };

  // Allows swiping a finger across the candles on mobile to blow them out
  const handleTouchSwipe = (e) => {
    const touch = e.touches[0];
    if (!touch) return;
    const elementUnderFinger = document.elementFromPoint(
      touch.clientX,
      touch.clientY
    );
    const candleBtn = elementUnderFinger?.closest("[data-candle-index]");
    if (candleBtn) {
      const idx = Number(candleBtn.getAttribute("data-candle-index"));
      if (litCandles[idx]) {
        toggleCandle(idx);
      }
    }
  };

  const blowAllCandles = () => {
    setLitCandles([false, false, false, false, false]);
    vibratePhone([60, 40, 120]);
    if (onAllBlownOut) {
      onAllBlownOut();
    }
  };

  const relightAll = () => {
    vibratePhone(30);
    setLitCandles(INITIAL_CANDLES);
  };

  return (
    <div className="cake-widget">
      <div
        className="cake-stage"
        role="group"
        aria-label="Interactive birthday cake with 5 clickable or swipeable candles"
        onTouchMove={handleTouchSwipe}
      >
        <div className="candles-row">
          {litCandles.map((isLit, index) => (
            <button
              key={index}
              type="button"
              data-candle-index={index}
              className={`candle-btn ${isLit ? "lit" : "blown"}`}
              onClick={() => toggleCandle(index)}
              aria-label={`Candle ${index + 1}: ${
                isLit ? "Lit. Tap or swipe to blow out" : "Blown out. Tap to relight"
              }`}
              title={isLit ? "Tap or swipe to blow out!" : "Tap to relight!"}
            >
              {isLit ? (
                <span className="candle-flame" />
              ) : (
                <span className="candle-smoke">~</span>
              )}
              <span className="candle-stick" />
            </button>
          ))}
        </div>

        <div className="cake-top-frosting">
          <span className="cake-cherry">🍓</span>
          <span className="cake-sprinkles">✦ • ✦ • ✦</span>
          <span className="cake-cherry">🍒</span>
        </div>

        <div className="cake-upper-tier">
          <div className="frosting-drip" />
        </div>

        <div className="cake-lower-tier">
          <span className="cake-ribbon-band">🎀 Make a Wish, Shreya! 🎀</span>
        </div>

        <div className="cake-plate" />
      </div>

      <div className="cake-hint">
        {litCount > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
            <span>Tap or swipe across the candles to blow them out! ({litCount} lit)</span>
            <button
              type="button"
              className="relight-link"
              onClick={blowAllCandles}
              style={{
                padding: "0.4rem 0.95rem",
                borderRadius: "999px",
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: "5px"
              }}
            >
              <Wind size={14} /> Blow All Candles 💨
            </button>
          </div>
        ) : (
          <span className="wish-granted">
            <Sparkles size={15} /> Yay! Wish made!{" "}
            <button type="button" className="relight-link" onClick={relightAll}>
              <Flame size={13} /> Relight candles
            </button>
          </span>
        )}
      </div>
    </div>
  );
}