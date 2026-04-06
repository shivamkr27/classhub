// src/components/assignment/FileUpload.jsx
import { useState } from "react";
import { uploadFile } from "../../services/fileService";

export default function FileUpload({ path, onUploadComplete }) {
  const [progress, setProgress] = useState(0);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const url = await uploadFile(file, path, setProgress);
      onUploadComplete({ name: file.name, url });
    } catch (err) {
      alert("Upload failed");
    }
  };

  return (
    <div className="p-4 border-2 border-dashed rounded-lg">
      <input type="file" onChange={handleFileChange} className="mb-2" />
      {progress > 0 && (
        <div className="w-full bg-gray-200 h-2 rounded">
          <div
            className="bg-blue-600 h-2 rounded"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
}
