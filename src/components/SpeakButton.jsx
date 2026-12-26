import React from 'react';
import { Volume2, Square } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SpeakButton({ id, text, label }) {
  const { speakingId, handleSpeak, t } = useApp();
  const isSpeaking = speakingId === id;

  return (
    <button
      id={`speak-${id}`}
      type="button"
      className={`btn-tts ${isSpeaking ? 'speaking' : ''}`}
      onClick={() => handleSpeak(id, text)}
      aria-label={isSpeaking ? t.stopReading : label || t.readAloud}
    >
      {isSpeaking ? <Square size={15} fill="currentColor" aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
      <span>{isSpeaking ? t.stopReading : label || t.readAloud}</span>
    </button>
  );
}
