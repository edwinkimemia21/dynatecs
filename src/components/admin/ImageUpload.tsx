"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { toast } from "./AdminToast";

type Props = {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  accept?: string;
};

export function ImageUpload({ value, onChange, label = "Image", accept = "image/*" }: Props) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function uploadFile(file: File) {
    if (!file.type.startsWith("image/")) {
      toast("Only images allowed", "error");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast("Max 5MB", "error");
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || "Upload failed");
      onChange(json.url);
      toast("Image uploaded");
    } catch (e: any) {
      toast(e.message || "Upload failed", "error");
    } finally {
      setUploading(false);
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) uploadFile(file);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-700">{label}</label>

      {/* Current preview */}
      {value ? (
        <div className="relative h-48 overflow-hidden rounded-xl border bg-slate-50">
          <Image src={value} alt="preview" fill className="object-cover" unoptimized />
          <div className="absolute bottom-2 right-2 flex gap-1">
            <button type="button" onClick={() => inputRef.current?.click()} className="rounded-lg bg-white/90 backdrop-blur px-3 py-1 text-xs font-medium hover:bg-white">Change</button>
            <button type="button" onClick={() => onChange("")} className="rounded-lg bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700">Remove</button>
          </div>
          <div className="absolute top-2 left-2 rounded-full bg-white/90 backdrop-blur px-2 py-1 text-xs font-mono text-slate-600 truncate max-w-[70%]">{value}</div>
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition ${dragOver ? "border-slate-900 bg-slate-50" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"}`}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">↑</div>
          <p className="mt-2 text-sm font-medium text-slate-900">{uploading ? "Uploading…" : "Click to upload or drag & drop"}</p>
          <p className="text-xs text-slate-500">PNG, JPG, WEBP up to 5MB</p>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) uploadFile(f);
          e.target.value = "";
        }}
      />

      {/* URL fallback */}
      <div className="flex gap-2">
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Or paste image URL https://… or /assets/images/…"
          className="flex-1 rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
        />
        {uploading && <span className="rounded-lg border bg-slate-50 px-3 py-2 text-xs">Uploading…</span>}
      </div>
      <p className="text-xs text-slate-500">Upload stores to Vercel Blob (public) or /public/uploads fallback. Recommended 1200×800.</p>
    </div>
  );
}
