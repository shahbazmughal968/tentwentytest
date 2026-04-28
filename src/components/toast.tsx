"use client";

import { useEffect } from "react";

type ToastProps = {
  message: string;
  onClose: () => void;
  durationMs?: number;
};

export const Toast = ({ message, onClose, durationMs = 3500 }: ToastProps) => {
  useEffect(() => {
    const timeoutId = window.setTimeout(onClose, durationMs);
    return () => window.clearTimeout(timeoutId);
  }, [durationMs, onClose]);

  return (
    <div className="fixed right-4 top-4 z-50 max-w-[90vw] rounded-md border border-[#f5c2c7] bg-[#fff1f3] px-4 py-3 text-sm text-[#842029] shadow-md md:max-w-[360px]">
      <div className="flex items-start gap-3">
        <p className="flex-1">{message}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close toast"
          className="text-[#842029] hover:opacity-70"
        >
          ✕
        </button>
      </div>
    </div>
  );
};
