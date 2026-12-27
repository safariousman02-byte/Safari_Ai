import { useState, useRef, useCallback, useEffect } from "react";

/**
 * Custom hook for all Safari voice features:
 * - Speech-to-text (Web Speech API)
 * - Hands-free voice activation
 * - Voice translation via Gemini
 * - Text-to-speech playback
 * - Audio file transcription via Gemini
 */
export function useVoice({ onTranscript, onAutoSubmit, autoReadReply }) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceActivation, setVoiceActivation] = useState(false);
  const [translateTo, setTranslateTo] = useState("none"); // "none" | "en" | "fr" | "es" | ...
  const [autoRead, setAutoRead] = useState(autoReadReply || false);
  const [voiceError, setVoiceError] = useState(null);

  const recognitionRef = useRef(null);
  const silenceTimerRef = useRef(null);

  // Check browser support for SpeechRecognition
  const SpeechRecognition =
    typeof window !== "undefined"
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  // ================= SPEECH-TO-TEXT =================
  const startListening = useCallback(() => {
    if (!SpeechRecognition) {
      setVoiceError("Speech recognition is not supported in this browser.");
      return;
    }

    setVoiceError(null);
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = voiceActivation;

    recognition.onstart = () => setIsListening(true);

    recognition.onresult = (event) => {
      let finalTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalTranscript += transcript + " ";
      }
      if (finalTranscript.trim()) {
        onTranscript?.(finalTranscript.trim());
        // If hands-free activation: auto-submit after short pause
        if (voiceActivation) {
          clearTimeout(silenceTimerRef.current);
          silenceTimerRef.current = setTimeout(() => {
            onAutoSubmit?.(finalTranscript.trim());
          }, 900);
        }
      }
    };

    recognition.onerror = (e) => {
      setVoiceError(e.error || "Voice error");
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      // If hands-free mode still on, restart listening automatically
      if (voiceActivation) {
        try {
          recognition.start();
        } catch {
          /* ignore */
        }
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [SpeechRecognition, voiceActivation, onTranscript, onAutoSubmit]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  const toggleListening = () => {
    if (isListening) stopListening();
    else startListening();
  };

  // ================= TEXT-TO-SPEECH =================
  const speak = useCallback((text) => {
    if (!("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, []);

  const stopSpeaking = useCallback(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  // ================= VOICE TRANSLATION =================
  // Translates a transcript into the selected target language using Gemini
  const translateText = useCallback(async (text, targetLang) => {
    if (!targetLang || targetLang === "none") return text;
    try {
      const res = await fetch(
        `${window.location.origin}/api/gemini/v1beta/openai/chat/completions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_GEMINI_API_KEY}`,
          },
          body: JSON.stringify({
            model: "gemini-3.5-flash-lite",
            messages: [
              {
                role: "user",
                content: `Translate the following text into ${targetLang} only, no explanation:\n\n${text}`,
              },
            ],
          }),
        }
      );
      const data = await res.json();
      return data.choices?.[0]?.message?.content?.trim() || text;
    } catch (err) {
      console.error("Translate error:", err);
      return text;
    }
  }, []);

  // ================= AUDIO FILE TRANSCRIPTION =================
  // Uses Gemini via OpenAI-compatible proxy with base64 audio data URL
  const transcribeAudioFile = useCallback(async (file) => {
    setVoiceError(null);
    try {
      // Read file as base64 Data URL
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const res = await fetch(
        `${window.location.origin}/api/gemini/v1beta/openai/chat/completions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_GEMINI_API_KEY}`,
          },
          body: JSON.stringify({
            model: "gemini-3.5-flash-lite",
            messages: [
              {
                role: "user",
                content: [
                  { type: "text", text: "Transcribe this audio accurately." },
                  { type: "input_audio", input_audio: { data: base64, format: "mp3" } },
                ],
              },
            ],
          }),
        }
      );
      const data = await res.json();
      const text = data.choices?.[0]?.message?.content?.trim();
      if (text) onTranscript?.(text);
      return text;
    } catch (err) {
      console.error(err);
      setVoiceError("Failed to transcribe audio file.");
      return null;
    }
  }, [onTranscript]);

  // Cleanup timers and speech on unmount
  useEffect(() => {
    return () => {
      clearTimeout(silenceTimerRef.current);
      recognitionRef.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  return {
    isListening,
    isSpeaking,
    voiceActivation,
    setVoiceActivation,
    translateTo,
    setTranslateTo,
    autoRead,
    setAutoRead,
    voiceError,
    toggleListening,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    translateText,
    transcribeAudioFile,
  };
}