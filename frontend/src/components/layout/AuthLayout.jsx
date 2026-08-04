const AuthLayout = ({ children }) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      {children}
    </main>
  );
};

export default AuthLayout;