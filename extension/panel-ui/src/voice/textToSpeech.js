export function speak(text) {
  if (!window.speechSynthesis) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  // 🔥 Detect language
  const hasHindiScript = /[\u0900-\u097F]/.test(text);
  const hasHindiWords =
    /\b(hai|kya|nahi|ka|ke|par|aap|kar)\b/i.test(text);

  if (hasHindiScript || hasHindiWords) {
    utterance.lang = "hi-IN";
  } else {
    utterance.lang = "en-US";
  }

  // 🔥 Choose best voice
  const voices = window.speechSynthesis.getVoices();

  let voice =
    voices.find(v => v.lang === utterance.lang) ||
    voices.find(v => v.lang.startsWith(utterance.lang)) ||
    voices[0];

  if (voice) utterance.voice = voice;

  utterance.rate = 0.95;
  utterance.pitch = 1;

  window.speechSynthesis.speak(utterance);
}



