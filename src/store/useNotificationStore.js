import { create } from "zustand";
import { db } from "../services/firebase.config";
import { collection, query, where, onSnapshot } from "firebase/firestore";

export const useNotificationStore = create((set) => ({
  unreadCount: 0,
  subscribeNotifications: (userId) => {
    const q = query(
      collection(db, "notifications"),
      where("userId", "==", userId),
      where("read", "==", false),
    );
    return onSnapshot(q, (snapshot) => set({ unreadCount: snapshot.size }));
  },
}));
