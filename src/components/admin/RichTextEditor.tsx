"use client";

import { useRef, useEffect, useState } from "react";

type Props = {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeight?: number;
};

export function RichTextEditor({ value, onChange, placeholder = "Start writing…", minHeight = 240 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  // Sync external value -> editor when not focused
  useEffect(() => {
    if (!ref.current) return;
    if (isFocused) return;
    if (ref.current.innerHTML !== value) {
      ref.current.innerHTML = value || "";
    }
  }, [value, isFocused]);

  // Initialize
  useEffect(() => {
    if (ref.current && !value) ref.current.innerHTML = "";
    if (ref.current && value && ref.current.innerHTML !== value) ref.current.innerHTML = value;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleInput = () => {
    if (!ref.current) return;
    onChange(ref.current.innerHTML);
  };

  const exec = (command: string, val?: string) => {
    document.execCommand(command, false, val);
    ref.current?.focus();
    handleInput();
  };

  const insertLink = () => {
    const url = prompt("Enter URL (https://…)");
    if (!url) return;
    exec("createLink", url);
  };

  const formatBlock = (tag: string) => {
    // modern way: execCommand formatBlock expects <h2> etc
    exec("formatBlock", tag);
  };

  const isEmpty = !value || value === "<br>" || value.replace(/<[^>]*>/g, "").trim() === "";

  return (
    <div className="overflow-hidden rounded-xl border bg-white focus-within:ring-2 focus-within:ring-slate-900/10 focus-within:border-slate-900">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b bg-slate-50 px-2 py-2">
        <div className="flex items-center gap-1">
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("bold")} className="rounded-lg border bg-white px-2.5 py-1 text-sm font-bold hover:bg-slate-50" title="Bold (Ctrl+B)">B</button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("italic")} className="rounded-lg border bg-white px-2.5 py-1 text-sm italic hover:bg-slate-50" title="Italic">I</button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("underline")} className="rounded-lg border bg-white px-2.5 py-1 text-sm underline hover:bg-slate-50" title="Underline">U</button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("strikeThrough")} className="rounded-lg border bg-white px-2 py-1 text-xs line-through hover:bg-slate-50">S</button>
        </div>
        <span className="mx-1 h-6 w-px bg-slate-200" />
        <div className="flex items-center gap-1">
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => formatBlock("<h2>")} className="rounded-lg border bg-white px-2 py-1 text-xs font-semibold hover:bg-slate-50">H2</button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => formatBlock("<h3>")} className="rounded-lg border bg-white px-2 py-1 text-xs font-semibold hover:bg-slate-50">H3</button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => formatBlock("<p>")} className="rounded-lg border bg-white px-2 py-1 text-xs hover:bg-slate-50">P</button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => formatBlock("<blockquote>")} className="rounded-lg border bg-white px-2 py-1 text-xs hover:bg-slate-50">❝</button>
        </div>
        <span className="mx-1 h-6 w-px bg-slate-200" />
        <div className="flex items-center gap-1">
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("insertUnorderedList")} className="rounded-lg border bg-white px-2 py-1 text-xs hover:bg-slate-50" title="Bullet list">• List</button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("insertOrderedList")} className="rounded-lg border bg-white px-2 py-1 text-xs hover:bg-slate-50" title="Numbered list">1. List</button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("justifyLeft")} className="rounded-lg border bg-white px-1.5 py-1 text-xs hover:bg-slate-50">≡</button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("justifyCenter")} className="rounded-lg border bg-white px-1.5 py-1 text-xs hover:bg-slate-50">≡</button>
        </div>
        <span className="mx-1 h-6 w-px bg-slate-200 hidden sm:block" />
        <div className="flex items-center gap-1">
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={insertLink} className="rounded-lg border bg-white px-2 py-1 text-xs font-medium text-brand hover:bg-slate-50">🔗 Link</button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("unlink")} className="rounded-lg border bg-white px-2 py-1 text-xs hover:bg-slate-50">Unlink</button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("removeFormat")} className="rounded-lg border bg-white px-2 py-1 text-xs hover:bg-slate-50">Clear</button>
        </div>
        <span className="ml-auto hidden items-center gap-1 text-xs text-slate-500 sm:inline-flex">
          {value.replace(/<[^>]*>/g, "").trim().length} chars
        </span>
      </div>

      {/* Editor */}
      <div className="relative">
        {isEmpty && !isFocused && (
          <div className="pointer-events-none absolute left-4 top-3 text-sm text-slate-400">{placeholder}</div>
        )}
        <div
          ref={ref}
          contentEditable
          suppressContentEditableWarning
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onInput={handleInput}
          className="prose prose-slate max-w-none min-h-[240px] px-4 py-3 text-sm leading-relaxed text-slate-800 focus:outline-none prose-p:my-2 prose-headings:font-semibold prose-h2:text-xl prose-h3:text-lg prose-a:text-brand prose-a:underline prose-blockquote:border-l-2 prose-blockquote:border-slate-200 prose-blockquote:pl-3 prose-blockquote:italic prose-ul:list-disc prose-ol:list-decimal prose-li:my-0.5 prose-code:rounded prose-code:bg-slate-100 prose-code:px-1"
          style={{ minHeight }}
          data-placeholder={placeholder}
        />
      </div>

      {/* Footer hint */}
      <div className="flex items-center justify-between border-t bg-slate-50 px-3 py-2 text-xs text-slate-500">
        <span>Rich text — headings, lists, links, bold/italic. Pasted images keep URL only.</span>
        <span className="hidden sm:inline">HTML saved to DB • Rendered on site</span>
      </div>
    </div>
  );
}
