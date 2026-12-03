import { useEffect, useState } from "react";
import { CalendarHeart, PartyPopper } from "lucide-react";

function calculateTimeLeft(targetDateString) {
  if (!targetDateString) return null;
  const target = new Date(targetDateString).getTime();
  if (Number.isNaN(target)) return null;

  const diff = target - Date.now();
  if (diff <= 0) {
    return { isBirthdayNow: true };
  }

  return {
    isBirthdayNow: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

export default function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetDate));
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetDate]);

  if (!timeLeft) return null;

  return (
    <div className="countdown-box" aria-live="polite">
      {timeLeft.isBirthdayNow ? (
        <div className="celebration-banner">
          <PartyPopper size={20} />
          <span>It&apos;s Celebration Time! Happy Birthday, Shreya! 🎉🎀</span>
        </div>
      ) : (
        <>
          <p className="countdown-title">
            <CalendarHeart size={15} /> Countdown to Shreya&apos;s Big Day
          </p>
          <div className="countdown-grid">
            <div className="time-pill">
              <strong>{String(timeLeft.days).padStart(2, "0")}</strong>
              <span>Days</span>
            </div>
            <div className="time-pill">
              <strong>{String(timeLeft.hours).padStart(2, "0")}</strong>
              <span>Hours</span>
            </div>
            <div className="time-pill">
              <strong>{String(timeLeft.minutes).padStart(2, "0")}</strong>
              <span>Mins</span>
            </div>
            <div className="time-pill">
              <strong>{String(timeLeft.seconds).padStart(2, "0")}</strong>
              <span>Secs</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}