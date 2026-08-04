import { Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const RootRedirect = () => {
  const {
    isAuthenticated,
    isLoading,
  } = useAuth();

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <p>Checking your session...</p>
      </main>
    );
  }

  return (
    <Navigate
      to={
        isAuthenticated
          ? "/dashboard"
          : "/login"
      }
      replace
    />
  );
};

export default RootRedirect;