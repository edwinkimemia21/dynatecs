"use client";

import { useState, useEffect } from "react";

let pushToast: (msg: string, type?: "success" | "error") => void = () => {};

export function AdminToaster() {
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);

  useEffect(() => {
    pushToast = (msg, type = "success") => {
      const id = Date.now();
      setToasts((t) => [...t, { id, msg, type }]);
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto rounded-lg border px-4 py-3 text-sm font-medium shadow-lg ${
            t.type === "error" ? "bg-red-600 text-white border-red-700" : "bg-slate-900 text-white border-slate-800"
          }`}
        >
          {t.msg}
        </div>
      ))}
    </div>
  );
}

export function toast(msg: string, type: "success" | "error" = "success") {
  pushToast(msg, type);
}
