import { useEffect, useState } from "react";
import { Gift, Heart, PartyPopper, Sparkles } from "lucide-react";
import LoadingScreen from "./components/LoadingScreen";
import BackgroundDecor from "./components/BackgroundDecor";
import ConfettiOverlay from "./components/ConfettiOverlay";
import MusicPlayer from "./components/MusicPlayer";
import BirthdayCake from "./components/BirthdayCake";
import CountdownTimer from "./components/CountdownTimer";
import ComedyCorner from "./components/ComedyCorner";
import MemoryGallery from "./components/MemoryGallery";
import LetterEnvelope from "./components/LetterEnvelope";
import Guestbook from "./components/Guestbook";

// Exact birthday message constant
const BIRTHDAY_MESSAGE =
  "Happy Birthday Shreya! उमिर त बढ़त जा रहल बा बाकिर ड्रामा कम ना होखे के चाहीं — आज के दिन पूरा मस्ती आ धमाल होखे के चाहीं! 🎀✨";

// Optional: Set Shreya's exact birthday date/time (ISO format) for the countdown/celebration timer
const BIRTHDAY_DATE = "2026-12-02T00:00:00";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [surpriseOpened, setSurpriseOpened] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [startMusicSignal, setStartMusicSignal] = useState(false);
  const [tapParticles, setTapParticles] = useState([]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  const triggerConfetti = () => {
    setConfettiKey((prev) => prev + 1);
  };

  const handleOpenSurprise = () => {
    setSurpriseOpened(true);
    setStartMusicSignal(true);
    triggerConfetti();
  };

  const handleScreenTap = (e) => {
    // Ignore taps directly inside inputs or textareas
    if (["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;

    const emojis = ["💖", "✨", "🌸", "🎀", "🥳"];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    const id = Date.now() + Math.random();

    setTapParticles((prev) => [
      ...prev.slice(-12),
      { id, x: e.clientX, y: e.clientY, emoji: randomEmoji }
    ]);

    setTimeout(() => {
      setTapParticles((prev) => prev.filter((p) => p.id !== id));
    }, 900);
  };

  return (
    <div className="app-shell" onClick={handleScreenTap}>
      {/* Floating tap emojis */}
      {tapParticles.map((p) => (
        <span
          key={p.id}
          className="tap-particle"
          style={{ left: p.x, top: p.y }}
        >
          {p.emoji}
        </span>
      ))}

      <LoadingScreen visible={isLoading} />
      <BackgroundDecor />
      <ConfettiOverlay burstKey={confettiKey} />

      <header className="navbar">
        <a className="brand" href="#home">
          <Heart size={18} fill="currentColor" />
          <span>Shreya&apos;s Day</span>
        </a>

        <nav className="nav-links" aria-label="Page sections">
          <a href="#comedy">Jokes</a>
          <a href="#memories">Memories</a>
          <a href="#letter">Letter</a>
          <a href="#wishes">Guestbook</a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="confetti-mini-btn"
            onClick={triggerConfetti}
            title="Launch confetti!"
            aria-label="Launch confetti"
          >
            <PartyPopper size={16} />
            <span className="confetti-btn-text">Confetti</span>
          </button>
          <MusicPlayer externalTrigger={startMusicSignal} />
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-card">
            <span className="eyebrow">
              <Sparkles size={14} /> DIGITAL BIRTHDAY GIFT
            </span>

            <h1>Happy Birthday, Shreya! 🎀</h1>
            <p className="hero-subtitle">
              A little website, a lot of wishes, and unlimited memories!
            </p>

            <BirthdayCake onAllBlownOut={triggerConfetti} />

            <div className="hero-cta-row">
              <button
                type="button"
                className="primary-button surprise-btn"
                onClick={handleOpenSurprise}
              >
                <Gift size={18} /> Open Your Surprise 💗
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={triggerConfetti}
              >
                <PartyPopper size={17} /> Launch Confetti 🎉
              </button>
            </div>

            {surpriseOpened && (
              <div className="surprise-reveal-card" role="region" aria-label="Birthday message">
                <div className="surprise-ribbon">🎀 Special Birthday Note 🎀</div>
                <p className="birthday-message-text">{BIRTHDAY_MESSAGE}</p>
              </div>
            )}

            <CountdownTimer targetDate={BIRTHDAY_DATE} />
          </div>
        </section>

        <ComedyCorner />
        <MemoryGallery />
        <LetterEnvelope />
        <Guestbook onWishAdded={triggerConfetti} />
      </main>

      <footer className="site-footer">
        Made with lots of birthday wishes for Shreya 💗
      </footer>
    </div>
  );
}