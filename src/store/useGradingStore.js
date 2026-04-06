import { doc, updateDoc } from "firebase/firestore";
import { db } from "../services/firebase.config";

export const gradeSubmission = async (submissionId, grade, feedback) => {
  await updateDoc(doc(db, "submissions", submissionId), {
    grade,
    feedback,
    status: "graded",
  });
};
