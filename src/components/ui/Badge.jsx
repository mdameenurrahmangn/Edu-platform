const Badge = ({ children, variant = 'default' }) => {
  const styles = {
    default: "bg-indigo-100 text-indigo-700",
    accent: "bg-amber-100 text-amber-700",
    success: "bg-emerald-100 text-emerald-700",
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${styles[variant]}`}>
      {children}
    </span>
  );
};

export default Badge;