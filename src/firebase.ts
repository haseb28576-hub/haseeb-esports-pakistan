import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "gen-lang-client-0983674208",
  appId: "1:946604648235:web:33e39e3f5f6bb5af0e076e",
  apiKey: "AIzaSyA_KRu33B0YfMqA2ml_iQoV2naPomupgvs",
  authDomain: "gen-lang-client-0983674208.firebaseapp.com",
  storageBucket: "gen-lang-client-0983674208.firebasestorage.app",
  messagingSenderId: "946604648235",
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firestore with custom Database ID & auto-detect long polling fallback
export const db = initializeFirestore(app, {
  experimentalAutoDetectLongPolling: true,
}, "ai-studio-haseebesportspak-84bf9b41-b42c-42b0-80af-d056a53b79a5");

// Initialize Firebase Auth
export const auth = getAuth(app);
