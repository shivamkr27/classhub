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
  serverTimestamp,
} from "firebase/firestore";

export const useSubmissionStore = create(() => ({
  submitAssignment: async (assignmentId, groupId, fileData) => {
    await addDoc(collection(db, "submissions"), {
      assignmentId,
      groupId,
      files: [fileData],
      status: "submitted",
      submittedAt: serverTimestamp(),
      grade: null,
    });
  },

  addComment: async (submissionId, commentData) => {
    await addDoc(collection(db, "submissions", submissionId, "comments"), {
      ...commentData,
      createdAt: serverTimestamp(),
    });
  },
}));
