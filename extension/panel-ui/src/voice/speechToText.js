export function startListening(onResult, onError, onEnd) {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    onError("Speech recognition not supported.");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-US"; // best supported
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    onResult(transcript);
  };

  recognition.onerror = () => {
    onError("Voice input failed.");
  };

  recognition.onend = () => {
    if (onEnd) onEnd();
  };

  recognition.start();
}


