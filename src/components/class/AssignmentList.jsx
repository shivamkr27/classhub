import { useEffect, useState } from "react";
import { useAssignmentStore } from "../../store/useAssignmentStore";
import { useAuthStore } from "../../store/useAuthStore";
import { useSubmissionStore } from "../../store/useSubmissionStore";
import { FileText, Users, CheckCircle } from "lucide-react";

export default function AssignmentList({ classId }) {
  const { assignments, fetchAssignments } = useAssignmentStore();
  const { user } = useAuthStore();
  const { submitAssignment } = useSubmissionStore();

  useEffect(() => {
    fetchAssignments(classId);
  }, [classId]);

  const handleFile = async (e, id) => {
    const file = e.target.files[0];
    await submitAssignment(id, "default-group", {
      name: file.name,
      url: "pending",
    });
    alert("Assignment Submitted!");
  };

  return (
    <div className="space-y-4">
      {assignments.map((asgn) => (
        <div key={asgn.id} className="bg-white p-6 rounded-xl border shadow-sm">
          <h3 className="text-xl font-bold">{asgn.title}</h3>
          <p className="text-gray-600">{asgn.description}</p>
          <div className="mt-4 flex items-center gap-6">
            <span className="text-sm flex items-center gap-1">
              <Users className="w-4" /> Max: {asgn.maxGroupMembers}
            </span>
            {user.role === "student" && (
              <input
                type="file"
                onChange={(e) => handleFile(e, asgn.id)}
                className="text-sm"
              />
            )}
            {user.role === "teacher" && (
              <button className="bg-green-600 text-white px-3 py-1 rounded">
                Grade Submissions
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
