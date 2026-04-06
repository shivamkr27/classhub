import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";
import { LogOut, LayoutDashboard, ArrowLeft } from "lucide-react";

export default function Navbar({ showBack }) {
  const navigate = useNavigate();
  const { logout } = useAuthStore();
  return (
    <nav className="bg-white border-b p-4 flex justify-between items-center sticky top-0 z-50">
      <div className="flex gap-4">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <ArrowLeft />
          </button>
        )}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 font-bold text-blue-600"
        >
          <LayoutDashboard /> ClassHub
        </button>
      </div>
      <button
        onClick={logout}
        className="text-red-600 flex items-center gap-2 px-4 py-2 hover:bg-red-50 rounded"
      >
        <LogOut className="w-5 h-5" /> Logout
      </button>
    </nav>
  );
}
