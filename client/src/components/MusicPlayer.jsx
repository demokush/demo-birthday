import { useEffect, useState } from "react";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { musicBox } from "../utils/musicBox";

export default function MusicPlayer({ externalTrigger }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Start music gently if user clicks "Open Your Surprise" and hasn't started music yet
  useEffect(() => {
    if (externalTrigger && !isPlaying) {
      musicBox.play();
      setIsPlaying(true);
    }
  }, [externalTrigger]);

  useEffect(() => {
    return () => musicBox.pause();
  }, []);

  const handlePlayPause = () => {
    if (isPlaying) {
      musicBox.pause();
      setIsPlaying(false);
    } else {
      musicBox.play();
      setIsPlaying(true);
    }
  };

  const handleMuteToggle = () => {
    const muted = musicBox.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div className="music-player-pill" role="region" aria-label="Birthday background music player">
      <span className={`music-disc ${isPlaying && !isMuted ? "spinning" : ""}`}>
        <Music2 size={16} />
      </span>

      <span className="music-label">Music Box</span>

      <button
        type="button"
        className="player-ctrl-btn"
        onClick={handlePlayPause}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        title={isPlaying ? "Pause melody" : "Play birthday melody"}
      >
        {isPlaying ? <Pause size={15} /> : <Play size={15} />}
        <span className="ctrl-text">{isPlaying ? "Pause" : "Play"}</span>
      </button>

      <button
        type="button"
        className="player-icon-btn"
        onClick={handleMuteToggle}
        aria-label={isMuted ? "Unmute music" : "Mute music"}
        title={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      </button>
    </div>
  );
}