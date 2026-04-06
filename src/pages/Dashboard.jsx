import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { useClassStore } from "../store/useClassStore";
import CreateClassModal from "../components/class/CreateClassModal";
import JoinClassModal from "../components/class/JoinClassModal";
import Navbar from "../components/common/Navbar";
import { Plus, Users, LayoutDashboard, Copy } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuthStore();
  const { classes, fetchClasses } = useClassStore();
  const navigate = useNavigate();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  useEffect(() => {
    if (user) fetchClasses(user.uid, user.role);
  }, [user, fetchClasses]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">My Classes</h1>
          <button
            onClick={() =>
              user.role === "teacher"
                ? setIsCreateModalOpen(true)
                : setIsJoinModalOpen(true)
            }
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus /> {user.role === "teacher" ? "Create Class" : "Join Class"}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {classes.map((cls) => (
            <div
              key={cls.id}
              onClick={() => navigate(`/class/${cls.id}`)}
              className="bg-white p-6 rounded-xl border hover:shadow-lg transition cursor-pointer"
            >
              <h3 className="font-bold text-lg mb-2">{cls.name}</h3>
              <p className="text-gray-500 text-sm mb-4">{cls.description}</p>
              <div className="border-t pt-4 flex justify-between text-sm text-gray-500">
                <span>
                  <Users className="inline w-4" /> {cls.studentCount}
                </span>
                <span className="font-mono text-blue-600">
                  Code: {cls.code}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
      <CreateClassModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
      <JoinClassModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />
    </div>
  );
}
