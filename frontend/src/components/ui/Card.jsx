const Card = ({ children }) => {
  return (
    <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
      {children}
    </div>
  );
};

export default Card;