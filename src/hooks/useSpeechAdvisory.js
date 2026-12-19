import { useCallback, useEffect, useRef, useState } from 'react';
import { HINDI_ADVISORY } from '../data/marketingData';

/**
 * Reusable hook for multilingual voice-note playback.
 * Prefers pre-rendered neural Indian-accent MP3 files (`options.audioUrl`)
 * so Hindi, Bhojpuri, Maithili, and Indian English sound crisp in every
 * browser, and falls back gracefully to Web Speech API if unavailable.
 */
export function useSpeechAdvisory(showToast) {
  const [playingId, setPlayingId] = useState(null);
  const audioRef = useRef(null);
  const fallbackTimerRef = useRef(null);

  const stop = useCallback(() => {
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
      } catch {
        // Ignore audio cleanup errors
      }
      audioRef.current = null;
    }
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore speech synthesis cancellation errors
    }
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    setPlayingId(null);
  }, []);

  const speakFallback = useCallback(
    (text, { lang = 'hi-IN', label = 'Hindi', note = '' } = {}) => {
      const langPrefix = lang.toLowerCase().split('-')[0];
      let usedSpeech = false;
      try {
        if (
          typeof window !== 'undefined' &&
          'speechSynthesis' in window &&
          typeof window.SpeechSynthesisUtterance !== 'undefined'
        ) {
          const utter = new window.SpeechSynthesisUtterance(text);
          utter.lang = lang;
          utter.rate = langPrefix === 'en' ? 0.95 : 0.92;

          const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
          const exactVoice = voices.find(
            (v) => v.lang && v.lang.toLowerCase() === lang.toLowerCase()
          );
          const prefixVoice = voices.find(
            (v) => v.lang && v.lang.toLowerCase().startsWith(langPrefix)
          );
          if (exactVoice || prefixVoice) {
            utter.voice = exactVoice || prefixVoice;
          }

          utter.onend = () => setPlayingId(null);
          utter.onerror = () => {
            setPlayingId(null);
            showToast?.(`Voice preview (${label}): ${note}`);
          };

          window.speechSynthesis.speak(utter);
          usedSpeech = true;
          showToast?.(`Playing ${label} advisory`);
        }
      } catch {
        usedSpeech = false;
      }

      if (!usedSpeech) {
        showToast?.(`Audio unavailable — ${note}`);
        fallbackTimerRef.current = window.setTimeout(() => {
          setPlayingId(null);
          fallbackTimerRef.current = null;
        }, 4500);
      }
    },
    [showToast]
  );

  const togglePlay = useCallback(
    (sourceId, text = HINDI_ADVISORY, options = {}) => {
      if (playingId === sourceId) {
        stop();
        return;
      }
      stop();
      setPlayingId(sourceId);

      const {
        audioUrl = null,
        lang = 'hi-IN',
        label = 'Hindi',
        note = '“2.1°C frost at 2:30 AM — irrigate 4:30–6:45 PM”',
      } = options;

      if (audioUrl && typeof Audio !== 'undefined') {
        try {
          const audio = new Audio(audioUrl);
          audio.preload = 'auto';
          audioRef.current = audio;

          audio.onended = () => {
            if (audioRef.current === audio) {
              audioRef.current = null;
            }
            setPlayingId(null);
          };

          audio.onerror = () => {
            if (audioRef.current === audio) {
              audioRef.current = null;
            }
            speakFallback(text, { lang, label, note });
          };

          const playPromise = audio.play();
          if (playPromise && typeof playPromise.then === 'function') {
            playPromise
              .then(() => {
                showToast?.(`Playing ${label} voice note`);
              })
              .catch(() => {
                if (audioRef.current === audio) {
                  audioRef.current = null;
                }
                speakFallback(text, { lang, label, note });
              });
          } else {
            showToast?.(`Playing ${label} voice note`);
          }
          return;
        } catch {
          // Fall through to speech synthesis
        }
      }

      speakFallback(text, { lang, label, note });
    },
    [playingId, showToast, speakFallback, stop]
  );

  useEffect(() => () => stop(), [stop]);

  return { playingId, togglePlay, stop };
}
