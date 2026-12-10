import { PhononTTS } from "phonon-tts";

/**
 * On-device Spanish TTS (Phonon 40m, gradium). The model (~75 MB) is
 * served same-origin from R2 via /models/* and downloads once on first
 * use into the browser's Cache API; after that it loads from disk and
 * works offline. Generation runs in a dedicated Web Worker on the CPU
 * — the main thread only receives audio.
 *
 * The same import exposes GraphonSTT (speech-to-text) for a future
 * dictation exercise type.
 */
let instance: Promise<PhononTTS> | null = null;

export type TtsProgress = { file: string; loaded: number; total: number | null };

export function loadTTS(onProgress?: (p: TtsProgress) => void): Promise<PhononTTS> {
  instance ??= PhononTTS.load({
    lang: "es",
    quant: "q8",
    model: {
      weights: { q8: "/models/phonon-es/model.q8.gguf" },
      tokenizer: "/models/phonon-es/tokenizer.json",
      config: "/models/phonon-es/config.json",
      voices: {
        default: "/models/phonon-es/default-voice.safetensors",
        Iker: "/models/phonon-es/iker.safetensors",
      },
      defaultVoice: "Iker",
    },
    onProgress,
  });
  return instance;
}
