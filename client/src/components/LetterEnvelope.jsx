import { useState } from "react";
import { Heart, Mail, MailOpen, Sparkles } from "lucide-react";

export default function LetterEnvelope() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="section letter-section" id="letter">
      <div className="section-heading">
        <p className="eyebrow">
          <Sparkles size={14} /> FROM THE HEART
        </p>
        <h2>A Birthday Letter For You 💌</h2>
        <p>Tap the sealed envelope below to open your note!</p>
      </div>

      <div className="envelope-wrapper">
        <div
          className={`cute-envelope ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen((prev) => !prev)}
          role="button"
          tabIndex={0}
          aria-expanded={isOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setIsOpen((prev) => !prev);
            }
          }}
        >
          <div className="envelope-flap" />
          <div className="wax-seal">
            <Heart size={22} fill="currentColor" />
          </div>
          <p className="envelope-label">For Shreya 🎀</p>
          <span className="envelope-tap-hint">
            {isOpen ? (
              <>
                <MailOpen size={14} /> Tap to fold back
              </>
            ) : (
              <>
                <Mail size={14} /> Tap to open letter
              </>
            )}
          </span>
        </div>

        <div className={`letter-paper ${isOpen ? "revealed" : ""}`}>
          <div className="letter-paper-inner">
            <p className="letter-salutation">Dear Shreya,</p>
            <p>
              Happy Birthday! Wishing you a day filled with genuine smiles, your favorite food,
              and zero stress. Thank you for always bringing warmth, laughter, and positive energy
              wherever you go.
            </p>
            <p>
              May this new year bring you closer to everything you dream of, along with plenty of
              random adventures and unforgettable memories along the way.
            </p>
            <p className="letter-signature">
              Always cheering for you,
              <br />
              <span>Your Friend 💗</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}