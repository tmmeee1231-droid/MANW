import { SpeechRecognition } from "@capacitor-community/speech-recognition";

// Bundled inside the Android APK so the native Capacitor plugin is registered
// locally instead of depending on a remote ESM CDN at runtime.
window.MANWSpeechRecognition = SpeechRecognition;
