"use client";

import { useState, useCallback } from "react";

type ToastVariant = "success" | "error" | "warning" | "info";

type Toast = {
  id: string;
  variant: ToastVariant;
  title?: string;
  message: string;
};

type UseToastReturn = {
  toasts: Toast[];
  toast: (options: Omit<Toast, "id">) => void;
  dismiss: (id: string) => void;
  success: (message: string, title?: string) => void;
  error: (message: string, title?: string) => void;
  warning: (message: string, title?: string) => void;
  info: (message: string, title?: string) => void;
};

/**
 * Hook pour afficher des notifications toast.
 * À utiliser avec le composant Toast (à implémenter en Phase 3).
 */
export function useToast(): UseToastReturn {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (options: Omit<Toast, "id">) => {
      const id = Math.random().toString(36).slice(2);
      const newToast: Toast = { ...options, id };

      setToasts((prev) => [...prev, newToast]);

      // Auto-dismiss après 4 secondes
      setTimeout(() => dismiss(id), 4000);
    },
    [dismiss],
  );

  const success = useCallback(
    (message: string, title?: string) => toast({ variant: "success", message, title }),
    [toast],
  );

  const error = useCallback(
    (message: string, title?: string) => toast({ variant: "error", message, title }),
    [toast],
  );

  const warning = useCallback(
    (message: string, title?: string) => toast({ variant: "warning", message, title }),
    [toast],
  );

  const info = useCallback(
    (message: string, title?: string) => toast({ variant: "info", message, title }),
    [toast],
  );

  return { toasts, toast, dismiss, success, error, warning, info };
}
