import { createContext, useContext, useState } from "react";
import { CheckCircle2, XCircle, X } from "lucide-react";
const ToastContext = createContext(null);
export const useToast = () => useContext(ToastContext);
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  function show(message, type = "success") {
    setToast({ message, type });
    window.clearTimeout(show.timer);
    show.timer = window.setTimeout(() => setToast(null), 4500);
  }
  return (
    <ToastContext.Provider value={show}>
      {children}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 left-1/2 z-50 flex max-w-[90vw] -translate-x-1/2 items-center gap-3 rounded-2xl px-5 py-3 text-sm font-medium shadow-xl ${toast.type === "error" ? "bg-rose-600 text-white" : "bg-[#31165b] text-white"}`}
        >
          {toast.type === "error" ? (
            <XCircle size={18} />
          ) : (
            <CheckCircle2 size={18} />
          )}
          <span>{toast.message}</span>
          <button
            aria-label="Close notification"
            onClick={() => setToast(null)}
          >
            <X size={16} />
          </button>
        </div>
      )}
    </ToastContext.Provider>
  );
}
