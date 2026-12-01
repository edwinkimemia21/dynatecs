/**
 * RichText — turns long marketing copy into readable, scannable blocks.
 *
 * Problem it solves: seed/DB copy arrives as 60–120-word "wall of text"
 * paragraphs. Rendering them 1:1 as stacked <p> tags looks like content
 * blocks and nobody reads them. These helpers split long paragraphs at
 * sentence boundaries into short 1–2 sentence chunks and render them with
 * a lede + comfortable measure + rhythm.
 */

const SENTENCE_RE = /[^.!?]+[.!?]+["”']?/g;

/** Split text into sentences (keeps trailing punctuation). */
export function splitSentences(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const matches = trimmed.match(SENTENCE_RE);
  if (!matches || matches.length === 0) return [trimmed];
  // Catch any trailing fragment without terminal punctuation.
  const consumed = matches.join("").length;
  const rest = trimmed.slice(consumed).trim();
  return rest ? [...matches.map((s) => s.trim()), rest] : matches.map((s) => s.trim());
}

function wordCount(s: string): number {
  return s.split(/\s+/).filter(Boolean).length;
}

/**
 * Flow long paragraphs into short readable chunks.
 * Each input paragraph becomes one or more chunks of at most
 * `maxSentences` sentences — but never splits a paragraph that is
 * already short, and never emits a chunk longer than ~65 words
 * (splits further on sentence boundaries when needed).
 */
export function flowParas(paras: string[], maxSentences = 2): string[] {
  const out: string[] = [];
  for (const para of paras) {
    if (!para || !para.trim()) continue;
    const sentences = splitSentences(para);
    if (sentences.length <= maxSentences && wordCount(para) <= 65) {
      out.push(para.trim());
      continue;
    }
    let current: string[] = [];
    let currentWords = 0;
    const flush = () => {
      if (current.length > 0) out.push(current.join(" "));
      current = [];
      currentWords = 0;
    };
    for (const s of sentences) {
      const w = wordCount(s);
      if (current.length >= maxSentences || (current.length > 0 && currentWords + w > 65)) flush();
      current.push(s);
      currentWords += w;
    }
    flush();
  }
  return out;
}

type ProseProps = {
  /** Long paragraphs — will be flowed into short chunks. */
  paras: string[];
  /** Render the first chunk larger as a lede. Defaults to true. */
  lede?: boolean;
  /** Drop cap on the first chunk. Defaults to true. */
  dropCap?: boolean;
  className?: string;
  chunkClassName?: string;
};

/**
 * Rendered long-form copy: lede + short paragraphs at a readable
 * measure. Use for intro / deep-dive / ROI / guarantee blocks.
 */
export function Prose({ paras, lede = true, dropCap = true, className = "", chunkClassName = "" }: ProseProps) {
  const chunks = flowParas(paras);
  if (chunks.length === 0) return null;
  const [first, ...rest] = chunks;
  return (
    <div className={`max-w-3xl space-y-4 ${className}`}>
      <p
        className={`leading-relaxed text-steel ${
          lede ? "text-lg font-medium sm:text-xl sm:leading-relaxed" : "text-slate-600"
        } ${lede && dropCap ? "first-letter:float-left first-letter:mr-2 first-letter:font-heading first-letter:text-5xl first-letter:leading-[0.9] first-letter:text-brand" : ""} ${chunkClassName}`}
      >
        {first}
      </p>
      {rest.map((chunk, i) => (
        <p key={i} className={`leading-relaxed text-slate-600 ${chunkClassName}`}>
          {chunk}
        </p>
      ))}
    </div>
  );
}
