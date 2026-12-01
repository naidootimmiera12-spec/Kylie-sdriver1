
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'kylie-sdriver.firebaseapp.com',
  projectId: 'kylie-sdriver',
  storageBucket: 'kylie-sdriver.firebasestorage.app',
  messagingSenderId: '144411533027',
  appId: 'YOUR_APP_ID',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
