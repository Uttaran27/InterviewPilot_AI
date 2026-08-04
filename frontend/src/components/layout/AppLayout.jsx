import { Link, Outlet, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";

const AppLayout = () => {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();

    toast.success("Logged out successfully.");

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link
            to="/dashboard"
            className="text-xl font-bold text-cyan-400"
          >
            InterviewPilot AI
          </Link>

          <nav className="flex items-center gap-4">
            <Link
              to="/dashboard"
              className="text-sm text-slate-300 transition hover:text-white"
            >
              Dashboard
            </Link>

            <Link
              to="/resume"
              className="text-sm text-slate-300 transition hover:text-white"
            >
              Resume
            </Link>

            <Link
              to="/interview/setup"
              className="text-sm text-slate-300 transition hover:text-white"
            >
              Start Interview
            </Link>

            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-white">
                {user?.name || "User"}
              </p>

              <p className="text-xs text-slate-400">
                {user?.email}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-red-500 hover:text-red-400"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;