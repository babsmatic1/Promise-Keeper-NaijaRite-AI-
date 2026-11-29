import { LanguageCode } from '../types';

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakPromiseText(
  text: string,
  language: LanguageCode,
  onEnd: () => void
): boolean {
  if (!isSpeechSupported()) {
    return false;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);

  const voices = window.speechSynthesis.getVoices();
  const preferredLangMap: Record<LanguageCode, string[]> = {
    en: ['en-NG', 'en-GB', 'en-US', 'en'],
    pcm: ['en-NG', 'en-GB', 'en'],
    ha: ['ha-NG', 'ha', 'en-NG', 'en-GB'],
    ig: ['ig-NG', 'ig', 'en-NG', 'en-GB'],
    yo: ['yo-NG', 'yo', 'en-NG', 'en-GB']
  };

  const candidates = preferredLangMap[language];
  for (const tag of candidates) {
    const match = voices.find((v) => v.lang.toLowerCase().startsWith(tag.toLowerCase()));
    if (match) {
      utterance.voice = match;
      utterance.lang = match.lang;
      break;
    }
  }

  utterance.rate = 0.94;
  utterance.pitch = 1.0;
  utterance.onend = onEnd;
  utterance.onerror = onEnd;

  window.speechSynthesis.speak(utterance);
  return true;
}
