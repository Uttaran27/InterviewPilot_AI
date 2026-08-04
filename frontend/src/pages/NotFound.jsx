import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-white">
      <h1 className="text-6xl font-bold">
        404
      </h1>

      <p className="text-slate-400">
        Page not found
      </p>

      <Link
        to="/login"
        className="rounded-lg bg-cyan-500 px-5 py-2 font-semibold text-slate-950"
      >
        Go to Login
      </Link>
    </main>
  );
};

export default NotFound;