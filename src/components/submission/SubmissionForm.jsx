import { useState } from "react";
import { useSubmissionStore } from "../../store/useSubmissionStore";
import { uploadFile } from "../../services/fileService";

export default function SubmissionForm({ assignmentId, groupId }) {
  const [uploading, setUploading] = useState(false);
  const { submitAssignment } = useSubmissionStore();

  const handleUpload = async (e) => {
    setUploading(true);
    const file = e.target.files[0];
    const url = await uploadFile(file, "submissions", () => {});
    await submitAssignment(assignmentId, groupId, { name: file.name, url });
    setUploading(false);
    alert("Submitted!");
  };

  return (
    <div className="border p-4 rounded bg-gray-50">
      <input type="file" onChange={handleUpload} disabled={uploading} />
      {uploading && <p>Uploading...</p>}
    </div>
  );
}
