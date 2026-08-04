const FullScreenLoader = ({
  title = "AI is analysing your resume",
  message = "Uploading your resume and generating your AI interview profile...",
}) => {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center rounded-xl bg-slate-950/80 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center shadow-2xl">
        <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent" />

        <h2 className="mt-6 text-2xl font-bold text-white">
          {title}
        </h2>

        <p className="mt-3 text-slate-400">
          {message}
        </p>

        <div className="mt-8 h-2 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-cyan-500" />
        </div>

        <p className="mt-6 text-sm text-slate-500">
          Please don't refresh or close this page.
        </p>
      </div>
    </div>
  );
};

export default FullScreenLoader;