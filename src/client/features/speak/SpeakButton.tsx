import { useEffect, useRef, useState } from "react";
import { loadTTS } from "../../tts";
import "./speak.css";

type State = "idle" | "loading" | "playing";

/**
 * Small speaker button that speaks a Spanish text with the on-device
 * Phonon voice. First use anywhere downloads the model (~75 MB, once);
 * a tooltip says so while that first load is running. The TTS queue
 * serializes requests; we pause any audio we started before making a
 * new one.
 */
export function SpeakButton({ text, title }: { text: string; title?: string }) {
  const [state, setState] = useState<State>("idle");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const onClick = async () => {
    if (state !== "idle") return;
    setState("loading");
    try {
      const tts = await loadTTS();
      const wav = await tts.synthWav(text);
      audioRef.current?.pause();
      const audio = new Audio(URL.createObjectURL(wav));
      audioRef.current = audio;
      audio.onended = () => setState("idle");
      await audio.play();
      setState("playing");
    } catch {
      // Failed loads are usually the one-time model download on a bad
      // connection; let the user retry.
      setState("idle");
    }
  };

  const busy = state !== "idle";
  const hint =
    state === "loading"
      ? "first use downloads the voice model (~75 MB, once)"
      : title ?? "listen";
  return (
    <button
      type="button"
      className={`speak-btn ${state === "playing" ? "speak-btn--playing" : ""}`}
      title={hint}
      aria-label={hint}
      disabled={busy}
      onClick={(e) => {
        e.stopPropagation();
        void onClick();
      }}
      onKeyDown={(e) => e.stopPropagation()}
    >
      {state === "loading" ? "…" : "🔊"}
    </button>
  );
}
