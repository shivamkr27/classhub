// src/services/firebase.config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDQPFPaJqS0BGGuAF2AQODNMb5Ds9dkan8",
  authDomain: "classhub-d2664.firebaseapp.com",
  projectId: "classhub-d2664",
  storageBucket: "classhub-d2664.firebasestorage.app",
  messagingSenderId: "802211382403",
  appId: "1:802211382403:web:8973f8a5e2ed8b521207b6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Offline Persistence ke saath Firestore initialize karein
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager(),
  }),
});

export const auth = getAuth(app);
export const storage = getStorage(app);
