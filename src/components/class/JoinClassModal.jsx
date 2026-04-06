// src/components/class/JoinClassModal.jsx
import { useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { useClassStore } from "../../store/useClassStore";
import { X, Hash } from "lucide-react";

export default function JoinClassModal({ isOpen, onClose }) {
  const [code, setCode] = useState("");
  const { user } = useAuthStore();
  const { joinClass, loading } = useClassStore();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await joinClass(code, user.uid);
    if (success) {
      setCode("");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">Join Class</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Class Code</label>
            <p className="text-xs text-gray-500 mb-3">
              Ask your teacher for the 6-character class code, then enter it
              here.
            </p>
            <div className="relative">
              <Hash className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                required
                maxLength={6}
                placeholder="e.g. ABC123"
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none uppercase"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || code.length < 5}
            className="w-full py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Joining..." : "Join Class"}
          </button>
        </form>
      </div>
    </div>
  );
}
