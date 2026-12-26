// Safe Web Speech API helper for English, Kannada, and Hindi read-aloud

const LANG_MAP = {
  en: 'en-IN',
  kn: 'kn-IN',
  hi: 'hi-IN',
};

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking() {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech cancellation edge cases
  }
}

export function speakText(text, lang = 'en', onEnd = () => {}) {
  if (!isSpeechSupported() || !text) {
    onEnd();
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const targetLang = LANG_MAP[lang] || 'en-IN';
    utterance.lang = targetLang;
    utterance.rate = 0.88; // Slightly slower for clear comprehension
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const matched =
      voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(lang)) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    if (matched) utterance.voice = matched;

    utterance.onend = () => onEnd();
    utterance.onerror = () => onEnd();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd();
    return false;
  }
}
