// src/store/useAssignmentStore.js
import { create } from "zustand";
import { db } from "../services/firebase.config";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  serverTimestamp,
  orderBy,
} from "firebase/firestore";
import toast from "react-hot-toast";

export const useAssignmentStore = create((set) => ({
  assignments: [],
  loading: false,

  fetchAssignments: async (classId) => {
    set({ loading: true });
    try {
      const q = query(
        collection(db, "classes", classId, "assignments"),
        orderBy("createdAt", "desc"),
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      set({ assignments: data, loading: false });
    } catch (error) {
      toast.error("Error loading assignments");
      set({ loading: false });
    }
  },

  createAssignment: async (classId, data) => {
    try {
      await addDoc(collection(db, "classes", classId, "assignments"), {
        ...data,
        createdAt: serverTimestamp(),
        submittedCount: 0,
        groupCount: 0,
      });
      toast.success("Assignment created!");
      return true;
    } catch (error) {
      toast.error("Failed to create assignment");
      return false;
    }
  },
}));
