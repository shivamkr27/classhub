// src/store/useClassStore.js
import { create } from "zustand";
import { db } from "../services/firebase.config";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  updateDoc,
  doc,
  arrayUnion,
  serverTimestamp,
  increment,
} from "firebase/firestore";
import toast from "react-hot-toast";

export const useClassStore = create((set, get) => ({
  classes: [],
  loading: false,

  // 1. Fetch Classes based on Role
  fetchClasses: async (userId, role) => {
    set({ loading: true });
    try {
      const classesRef = collection(db, "classes");
      let q;
      if (role === "teacher") {
        q = query(classesRef, where("teacher_id", "==", userId));
      } else {
        q = query(classesRef, where("students", "array-contains", userId));
      }

      const querySnapshot = await getDocs(q);
      const fetchedClasses = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      set({ classes: fetchedClasses, loading: false });
    } catch (error) {
      console.error(error);
      toast.error("Failed to load classes");
      set({ loading: false });
    }
  },

  // 2. Create a New Class (For Teachers)
  createClass: async (teacherId, classData) => {
    set({ loading: true });
    try {
      // Generate 6-char unique code (e.g., PHY101 -> random string)
      const code = Math.random().toString(36).substring(2, 8).toUpperCase();

      const newClass = {
        ...classData,
        code,
        teacher_id: teacherId,
        students: [],
        studentCount: 0,
        isActive: true,
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, "classes"), newClass);

      // Update local state so UI updates instantly
      set((state) => ({
        classes: [{ id: docRef.id, ...newClass }, ...state.classes],
        loading: false,
      }));
      toast.success(`Class created! Code: ${code}`);
      return true; // Success
    } catch (error) {
      console.error(error);
      toast.error("Failed to create class");
      set({ loading: false });
      return false;
    }
  },

  // 3. Join a Class using Code (For Students)
  joinClass: async (code, studentId) => {
    set({ loading: true });
    try {
      // Find class by code
      const classesRef = collection(db, "classes");
      const q = query(classesRef, where("code", "==", code.toUpperCase()));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        toast.error("Invalid class code!");
        set({ loading: false });
        return false;
      }

      const classDoc = querySnapshot.docs[0];
      const classData = classDoc.data();

      // Check if already enrolled
      if (classData.students.includes(studentId)) {
        toast.error("You are already in this class!");
        set({ loading: false });
        return false;
      }

      // Add student to class
      await updateDoc(doc(db, "classes", classDoc.id), {
        students: arrayUnion(studentId),
        studentCount: increment(1),
      });

      toast.success(`Joined ${classData.name} successfully!`);
      // Refresh classes list
      get().fetchClasses(studentId, "student");
      return true;
    } catch (error) {
      console.error(error);
      toast.error("Failed to join class");
      set({ loading: false });
      return false;
    }
  },
}));
