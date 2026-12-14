import { useEffect } from "react";

const TYPE_CLASSES = {
  success: "border-l-green-500",
  error: "border-l-red-500",
  info: "border-l-blue-500",
  warning: "border-l-yellow-500",
};

/** The severities a toast can carry. */
export type ToastType = keyof typeof TYPE_CLASSES;

interface ToastProps {
  /** Toast message text. */
  message: string;
  /** Toast visual type. */
  type?: ToastType;
  /** Callback when toast should be removed. */
  onDismiss: () => void;
  /** Auto-dismiss duration in ms. */
  duration?: number;
}

function normalizeToastMessage(message: unknown): string {
  if (typeof message === "string") return message;
  if (Array.isArray(message)) {
    return message
      .map((item) =>
        typeof item === "string" ? item : (item as { msg?: string })?.msg || JSON.stringify(item),
      )
      .filter(Boolean)
      .join("; ");
  }
  if (message && typeof message === "object") {
    return (
      (message as { msg?: string; message?: string }).msg ||
      (message as { message?: string }).message ||
      JSON.stringify(message)
    );
  }
  return message == null ? "" : String(message);
}

/**
 * Single toast notification component.
 */
export default function Toast({ message, type = "info", onDismiss, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [onDismiss, duration]);

  const safeMessage = normalizeToastMessage(message);

  return (
    <div
      className={`bg-surface border border-app-border border-l-4 rounded-lg shadow-md px-4 py-3 text-foreground ${TYPE_CLASSES[type] || TYPE_CLASSES.info}`}
      role="alert"
    >
      <div className="flex items-center justify-between gap-2">
        <span>{safeMessage}</span>
        <button
          type="button"
          onClick={onDismiss}
          className="ml-2 text-muted-foreground hover:text-foreground transition-colors duration-150"
          aria-label="Dismiss"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
