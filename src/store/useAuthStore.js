// src/store/useAuthStore.js
import { create } from "zustand";
import { auth, db } from "../services/firebase.config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import toast from "react-hot-toast";

export const useAuthStore = create((set) => ({
  user: null, // Yahan user ki details rahengi (name, role, email)
  loading: true, // App load hote time true rahega

  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),

  // 1. SIGNUP FUNCTION
  signup: async (email, password, name, role) => {
    set({ loading: true });
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const uid = userCredential.user.uid;

      // Firestore me user data save karna
      const userData = {
        name,
        email,
        role, // 'teacher' ya 'student'
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`, // Default auto-generated avatar
        enrolledClasses: [],
        createdAt: serverTimestamp(),
      };

      await setDoc(doc(db, "users", uid), userData);

      set({ user: { uid, ...userData }, loading: false });
      toast.success("Account created successfully!");
    } catch (error) {
      set({ loading: false });
      toast.error(error.message);
      throw error;
    }
  },

  // 2. LOGIN FUNCTION
  login: async (email, password) => {
    set({ loading: true });
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const uid = userCredential.user.uid;

      // Firestore se user details lana (like role, name)
      const userDoc = await getDoc(doc(db, "users", uid));
      if (userDoc.exists()) {
        set({ user: { uid, ...userDoc.data() }, loading: false });
        toast.success("Welcome back!");
      } else {
        toast.error("User data not found!");
        set({ loading: false });
      }
    } catch (error) {
      set({ loading: false });
      toast.error("Invalid email or password");
      throw error;
    }
  },

  // 3. LOGOUT FUNCTION
  logout: async () => {
    set({ loading: true });
    try {
      await signOut(auth);
      set({ user: null, loading: false });
      toast.success("Logged out successfully");
    } catch (error) {
      set({ loading: false });
      toast.error(error.message);
    }
  },
}));
