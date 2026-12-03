import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Sparkles, X, ZoomIn } from "lucide-react";

// Easily replace image paths with your own photos inside client/public/photos/
const MEMORIES = [
  {
    id: 1,
    image: "/photos/memory-1.jpeg",
    title: "Sweetest Smile",
    caption: "A little sparkle, a beautiful smile, and a whole lot of reasons to make every moment special.",
    dateTag: "Memory #01",
    bgGradient: "linear-gradient(135deg, #ffd6e7 0%, #e7d4ff 100%)",
    emoji: "🎀"
  },
  {
    id: 2,
    image: "/photos/memory-2.jpeg",
    title: "Pretty Little Moments",
    caption: "A little sunshine, a bunch of flowers, and a moment that deserves to be remembered forever.",
    dateTag: "Memory #02",
    bgGradient: "linear-gradient(135deg, #ffe5ec 0%, #fff0d6 100%)",
    emoji: "✨"
  },
  {
    id: 3,
    image: "/photos/memory-3.jpeg",
    title: "Lost in Her Own Little World",
    caption: "Those random pictures, endless conversations, and little moments that somehow become the best memories.",
    dateTag: "Memory #03",
    bgGradient: "linear-gradient(135deg, #f3d9fa 0%, #ffd8e8 100%)",
    emoji: "🌷"
  },
  {
    id: 4,
    image: "/photos/memory-4.jpeg",
    title: "Here's to Many More",
    caption: "Collecting more happy chapters, adventures, and inside jokes!",
    dateTag: "Memory #04",
    bgGradient: "linear-gradient(135deg, #ffccd5 0%, #e2ece9 100%)",
    emoji: "💖"
  }
];

export default function MemoryGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [failedImages, setFailedImages] = useState({});
  const [touchStartX, setTouchStartX] = useState(null);

  const selectedMemory = selectedIndex !== null ? MEMORIES[selectedIndex] : null;

  const handleImgError = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const showNext = () => {
    setSelectedIndex((prev) => (prev + 1) % MEMORIES.length);
  };

  const showPrev = () => {
    setSelectedIndex((prev) => (prev - 1 + MEMORIES.length) % MEMORIES.length);
  };

  // Mobile swipe gestures inside lightbox
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;

    if (diff > 50) {
      showNext();
    } else if (diff < -50) {
      showPrev();
    }
    setTouchStartX(null);
  };

  // Keyboard navigation when lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "Escape") setSelectedIndex(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <section className="section memories-section" id="memories">
      <div className="section-heading">
        <p className="eyebrow">
          <Heart size={14} fill="currentColor" /> SNAPSHOTS OF HAPPINESS
        </p>
        <h2>Little Moments, Big Memories 💕</h2>
        <p>Tap any memory card to view &amp; swipe through!</p>
      </div>

      <div className="memory-grid">
        {MEMORIES.map((item, index) => {
          const isPlaceholder = failedImages[item.id];
          return (
            <article
              key={item.id}
              className="memory-card"
              onClick={() => setSelectedIndex(index)}
              tabIndex={0}
              role="button"
              aria-label={`Open ${item.title}`}
              onKeyDown={(e) => e.key === "Enter" && setSelectedIndex(index)}
            >
              <div className="photo-frame" style={{ background: item.bgGradient }}>
                {!isPlaceholder ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={() => handleImgError(item.id)}
                  />
                ) : (
                  <div className="cute-placeholder">
                    <span className="placeholder-emoji">{item.emoji}</span>
                    <span className="placeholder-tag">{item.dateTag}</span>
                    <small>Add {item.image.replace("/photos/", "")}</small>
                  </div>
                )}
                <span className="zoom-badge">
                  <ZoomIn size={15} />
                </span>
              </div>

              <div className="memory-meta">
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
              </div>
            </article>
          );
        })}
      </div>

      <p
        className="gallery-tip"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "6px",
          textAlign: "center",
          marginTop: "1.5rem"
        }}
      >
        <Heart size={14} fill="currentColor" /> Effortlessly gorgeous in every frame — may you keep shining just like this always ✨
      </p>

      {selectedMemory && (
        <div
          className="lightbox-backdrop"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedMemory.title}
        >
          <div
            className="lightbox-card"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>

            <div
              className="lightbox-media"
              style={{ background: selectedMemory.bgGradient, position: "relative" }}
            >
              {!failedImages[selectedMemory.id] ? (
                <img src={selectedMemory.image} alt={selectedMemory.title} />
              ) : (
                <div className="cute-placeholder large">
                  <span className="placeholder-emoji">{selectedMemory.emoji}</span>
                  <span className="placeholder-tag">{selectedMemory.dateTag}</span>
                  <p>Your favorite photo goes right here!</p>
                </div>
              )}

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                style={{
                  position: "absolute",
                  left: "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "rgba(255, 255, 255, 0.85)",
                  border: "none",
                  borderRadius: "50%",
                  width: "38px",
                  height: "38px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
                }}
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "rgba(255, 255, 255, 0.85)",
                  border: "none",
                  borderRadius: "50%",
                  width: "38px",
                  height: "38px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
                }}
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="lightbox-caption">
              <span className="eyebrow">
                <Sparkles size={13} /> {selectedMemory.dateTag} • {selectedIndex + 1} / {MEMORIES.length}
              </span>
              <h3>{selectedMemory.title}</h3>
              <p>{selectedMemory.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}