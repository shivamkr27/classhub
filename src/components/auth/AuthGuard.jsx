// src/components/auth/AuthGuard.jsx
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

// Agar user login nahi hai, toh wapas Login page par bhej do
export const RequireAuth = ({ children }) => {
  const { user, loading } = useAuthStore();

  if (loading)
    return (
      <div className="h-screen w-full flex items-center justify-center text-xl">
        Loading ClassHub...
      </div>
    );
  if (!user) return <Navigate to="/login" replace />;

  return children;
};

// Agar user already login hai, toh wapas Dashboard par bhej do (taki wo wapas login page na dekh sake)
export const RequireGuest = ({ children }) => {
  const { user, loading } = useAuthStore();

  if (loading)
    return (
      <div className="h-screen w-full flex items-center justify-center text-xl">
        Loading...
      </div>
    );
  if (user) return <Navigate to="/dashboard" replace />;

  return children;
};
