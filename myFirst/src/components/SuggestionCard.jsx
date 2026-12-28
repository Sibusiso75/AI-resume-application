
import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Lightbulb,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function SuggestionCard({ suggestion = {}, index = 0 }) {
  const [expanded, setExpanded] = useState(index === 0);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");

  const {
    title = "Resume improvement",
    description = "",
    before = "",
    after = "",
    reason = "",
  } = suggestion;

  const copyText = async () => {
    if (!after.trim()) {
      setCopyError("There is no suggested text to copy.");
      return;
    }

    try {
      await navigator.clipboard.writeText(after);

      setCopied(true);
      setCopyError("");

      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setCopyError("Unable to copy. Please copy the text manually.");
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/60 transition duration-300 hover:border-indigo-500/40">

      {/* Card Header */}
      <button
        type="button"
        onClick={() => setExpanded((previous) => !previous)}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between gap-3 p-4 text-left transition hover:bg-slate-900/50 sm:p-5"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-sm font-bold text-indigo-400">
            {String(index + 1).padStart(2, "0")}
          </div>

          <div className="min-w-0">
            <h4 className="break-words text-sm font-bold text-slate-200">
              {title}
            </h4>

            {description && (
              <p className="mt-1 break-words text-xs leading-5 text-slate-500">
                {description}
              </p>
            )}
          </div>
        </div>

        {expanded ? (
          <ChevronUp
            size={18}
            className="shrink-0 text-slate-400"
          />
        ) : (
          <ChevronDown
            size={18}
            className="shrink-0 text-slate-400"
          />
        )}
      </button>

      {/* Expanded Content */}
      {expanded && (
        <div className="animate-fade-in border-t border-slate-800 p-4 sm:p-5">

          {/* Original Resume Text */}
          <div className="mb-5">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-400" />

              <p className="text-[10px] font-bold uppercase tracking-wider text-rose-400">
                Current bullet example
              </p>
            </div>

            <div className="rounded-lg border border-rose-500/10 bg-rose-500/5 p-3 text-xs leading-6 text-slate-400 sm:text-sm">
              {before || "No original bullet provided."}
            </div>
          </div>

          {/* Suggested Improvement */}
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <ArrowRight
                size={15}
                className="text-emerald-400"
              />

              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                Suggested improvement
              </p>

              <Sparkles
                size={13}
                className="text-emerald-400"
              />
            </div>

            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 text-xs leading-6 text-slate-200 sm:text-sm">
              {after || "No suggested improvement available."}
            </div>
          </div>

          {/* Reason */}
          {reason && (
            <div className="mt-4 flex items-start gap-2 rounded-lg bg-amber-500/5 p-3">
              <Lightbulb
                size={16}
                className="mt-0.5 shrink-0 text-amber-400"
              />

              <p className="text-xs leading-5 text-slate-400">
                {reason}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] text-slate-500">
              Review this suggestion before adding it to your resume.
            </p>

            <button
              type="button"
              onClick={copyText}
              disabled={!after.trim()}
              className={`flex shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold transition ${
                copied
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-indigo-600 text-white hover:bg-indigo-500"
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {copied ? (
                <Check size={14} />
              ) : (
                <Copy size={14} />
              )}

              {copied ? "Copied!" : "Copy suggestion"}
            </button>
          </div>

          {copyError && (
            <p role="alert" className="mt-2 text-xs text-rose-400">
              {copyError}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
