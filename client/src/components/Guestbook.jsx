import { useEffect, useState } from "react";
import { Heart, MessageCircleHeart, Send } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Guestbook({ onWishAdded }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState([]);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  async function fetchWishes() {
    try {
      const response = await fetch(`${API_URL}/api/wishes`);
      if (!response.ok) throw new Error("Unable to load wishes");
      const data = await response.json();
      setWishes(Array.isArray(data) ? data : []);
    } catch {
      setStatus({
        type: "info",
        text: "Start the backend server (npm run dev) to sync guestbook wishes across visits!"
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWishes();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanMessage) {
      setStatus({ type: "error", text: "Please enter both your name and a birthday wish." });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const response = await fetch(`${API_URL}/api/wishes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: cleanName, message: cleanMessage })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not save your wish.");
      }

      setWishes((prev) => [data, ...prev]);
      setName("");
      setMessage("");
      setStatus({ type: "success", text: "Your birthday wish is pinned on Shreya's wall! 💗" });
      if (onWishAdded) onWishAdded();
    } catch (err) {
      // Fallback local display if backend isn't running yet
      const fallbackWish = {
        id: `local-${Date.now()}`,
        name: cleanName,
        message: cleanMessage,
        createdAt: new Date().toISOString()
      };
      setWishes((prev) => [fallbackWish, ...prev]);
      setName("");
      setMessage("");
      setStatus({
        type: "info",
        text: `${err.message} (Added locally on screen for now!)`
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="section wishes-section" id="wishes">
      <div className="section-heading">
        <p className="eyebrow">
          <MessageCircleHeart size={14} /> SHREYA&apos;S BIRTHDAY WALL
        </p>
        <h2>Leave a Birthday Wish 🎀</h2>
        <p>Write a sweet note, funny memory, or blessing for Shreya!</p>
      </div>

      <div className="guestbook-layout">
        <form className="wish-form" onSubmit={handleSubmit}>
          <label htmlFor="guest-name">Your Name</label>
          <input
            id="guest-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ananya, Aarav..."
            maxLength={40}
          />

          <label htmlFor="guest-message">Your Birthday Wish</label>
          <textarea
            id="guest-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Happy Birthday Shreya! Wishing you..."
            rows={4}
            maxLength={500}
          />

          <button className="primary-button" type="submit" disabled={submitting}>
            <Send size={16} /> {submitting ? "Sending..." : "Post Birthday Wish"}
          </button>

          {status.text && (
            <p className={`form-status ${status.type}`} role="status">
              {status.text}
            </p>
          )}
        </form>

        <div className="wishes-list">
          {loading ? (
            <p className="empty-wishes">Loading birthday wishes... ✨</p>
          ) : wishes.length === 0 ? (
            <p className="empty-wishes">No wishes yet — be the first to sign Shreya&apos;s guestbook! 💌</p>
          ) : (
            wishes.map((wish) => (
              <article className="wish-item" key={wish.id}>
                <div className="wish-avatar" aria-hidden="true">
                  <Heart size={16} fill="currentColor" />
                </div>
                <div className="wish-body">
                  <div className="wish-header">
                    <strong>{wish.name}</strong>
                    {wish.createdAt && (
                      <time dateTime={wish.createdAt}>
                        {new Date(wish.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short"
                        })}
                      </time>
                    )}
                  </div>
                  <p>{wish.message}</p>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}