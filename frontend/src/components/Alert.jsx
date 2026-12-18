const stylesByType = {
  error: "bg-red-50 border-red-200 text-red-700",
  success: "bg-emerald-50 border-emerald-200 text-emerald-700",
  info: "bg-navy-50 border-navy-200 text-navy-700",
};

/**
 * Reusable inline alert for form/API feedback.
 * type: "error" | "success" | "info"
 */
const Alert = ({ type = "info", message, onClose }) => {
  if (!message) return null;

  return (
    <div
      role="alert"
      className={`flex items-start justify-between gap-3 rounded-md border px-4 py-3 text-sm ${stylesByType[type]}`}
    >
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss message"
          className="text-current opacity-70 hover:opacity-100"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default Alert;
