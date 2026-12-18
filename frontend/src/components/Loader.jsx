const Loader = ({ label = "Loading" }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16" role="status" aria-live="polite">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-navy-100 border-t-navy-700" />
      <span className="text-sm text-muted">{label}...</span>
    </div>
  );
};

export default Loader;
