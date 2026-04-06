import { create } from "zustand";
import { db } from "../services/firebase.config";
import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  updateDoc,
  arrayUnion,
  runTransaction,
} from "firebase/firestore";

export const useGroupStore = create((set) => ({
  students: [], // Pool ke students
  groups: [],

  // Students ka pool aur groups fetch karna
  subscribeToGroupData: (assignmentId) => {
    const qStudents = query(
      collection(db, "students_pool"),
      where("assignmentId", "==", assignmentId),
    );
    const qGroups = query(
      collection(db, "assignments", assignmentId, "groups"),
    );

    onSnapshot(qStudents, (snap) =>
      set({ students: snap.docs.map((d) => ({ id: d.id, ...d.data() })) }),
    );
    onSnapshot(qGroups, (snap) =>
      set({ groups: snap.docs.map((d) => ({ id: d.id, ...d.data() })) }),
    );
  },

  // Group join logic with limit check
  joinGroup: async (assignmentId, groupId, student, maxMembers) => {
    try {
      await runTransaction(db, async (transaction) => {
        const groupRef = doc(
          db,
          "assignments",
          assignmentId,
          "groups",
          groupId,
        );
        const groupDoc = await transaction.get(groupRef);

        if (groupDoc.data().members.length >= maxMembers)
          throw new Error("Group Full");

        transaction.update(groupRef, { members: arrayUnion(student.id) });
      });
      alert("Joined successfully");
    } catch (err) {
      alert(err.message);
    }
  },
}));
