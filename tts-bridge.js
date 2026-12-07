import { TextToSpeech } from '@capacitor-community/text-to-speech';

// Do not return the Capacitor plugin proxy itself from an async function.
// Capacitor plugin proxies expose a "then" trap; Promise resolution treats
// them as thenables and Android throws: TextToSpeech.then() is not implemented.
window.MANWTextToSpeech = Object.freeze({
  speak: (options) => TextToSpeech.speak(options),
  stop: () => TextToSpeech.stop(),
});
