// src/components/assignment/CreateAssignmentModal.jsx
import { useState } from "react";
import { useAssignmentStore } from "../../store/useAssignmentStore";
import { X, FilePlus, Calendar, Users } from "lucide-react";
import toast from "react-hot-toast";

export default function CreateAssignmentModal({ isOpen, onClose, classId }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    deadline: "",
    maxGroupMembers: 4,
  });
  const { createAssignment, loading } = useAssignmentStore();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await createAssignment(classId, {
      ...formData,
      deadline: new Date(formData.deadline),
    });
    if (success) {
      setFormData({
        title: "",
        description: "",
        deadline: "",
        maxGroupMembers: 4,
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">New Assignment</h2>
          <button onClick={onClose}>
            <X className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            required
            className="w-full p-2 border rounded"
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />
          <textarea
            placeholder="Description"
            required
            className="w-full p-2 border rounded"
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
          <div className="flex gap-4">
            <input
              type="date"
              required
              className="w-full p-2 border rounded"
              onChange={(e) =>
                setFormData({ ...formData, deadline: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Max members"
              className="w-full p-2 border rounded"
              onChange={(e) =>
                setFormData({ ...formData, maxGroupMembers: e.target.value })
              }
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded"
          >
            Create Assignment
          </button>
        </form>
      </div>
    </div>
  );
}
