const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`
        bg-white
        border border-slate-200
        rounded-3xl
        shadow-sm
        hover:shadow-xl
        hover:-translate-y-0.5
        transition-all
        duration-300
        p-5 
        lg:p-6
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;
