import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
const env = import.meta.env;
export const hasFirebaseConfig = Boolean(env.VITE_FIREBASE_API_KEY && env.VITE_FIREBASE_APP_ID);
let auth = null;
if (hasFirebaseConfig) {
  const firebaseConfig = {
    apiKey: env.VITE_FIREBASE_API_KEY,
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: env.VITE_FIREBASE_APP_ID,
  };
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
} else {
  console.warn('[ToyTopia] Firebase is not configured. Create .env.local to enable Auth.');
}
export { auth };
