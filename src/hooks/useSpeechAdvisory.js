import { useCallback, useEffect, useRef, useState } from 'react';
import { HINDI_ADVISORY } from '../data/marketingData';

/**
 * Reusable hook for hi-IN Web Speech API playback with animated waveform
 * state and graceful toast fallback when speech synthesis is unavailable.
 */
export function useSpeechAdvisory(showToast) {
  const [playingId, setPlayingId] = useState(null);
  const fallbackTimerRef = useRef(null);

  const stop = useCallback(() => {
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

  const togglePlay = useCallback(
    (sourceId, text = HINDI_ADVISORY) => {
      if (playingId === sourceId) {
        stop();
        return;
      }
      stop();
      setPlayingId(sourceId);

      let usedSpeech = false;
      try {
        if (
          typeof window !== 'undefined' &&
          'speechSynthesis' in window &&
          typeof window.SpeechSynthesisUtterance !== 'undefined'
        ) {
          const utter = new window.SpeechSynthesisUtterance(text);
          utter.lang = 'hi-IN';
          utter.rate = 0.94;

          const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
          const hiVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('hi'));
          if (hiVoice) utter.voice = hiVoice;

          utter.onend = () => setPlayingId(null);
          utter.onerror = () => {
            setPlayingId(null);
            showToast?.('Voice preview: “2.1°C frost at 2:30 AM — irrigate 4:30–6:45 PM”');
          };

          window.speechSynthesis.speak(utter);
          usedSpeech = true;
          showToast?.('Playing Hindi frost advisory (hi-IN)');
        }
      } catch {
        usedSpeech = false;
      }

      if (!usedSpeech) {
        showToast?.('Speech unavailable — “आज रात 2.1°C पाला: 4:30–6:45 PM सिंचाई करें”');
        fallbackTimerRef.current = window.setTimeout(() => {
          setPlayingId(null);
          fallbackTimerRef.current = null;
        }, 4000);
      }
    },
    [playingId, showToast, stop]
  );

  useEffect(() => () => stop(), [stop]);

  return { playingId, togglePlay, stop };
}
