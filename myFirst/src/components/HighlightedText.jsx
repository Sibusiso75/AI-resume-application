
import { SearchX, Search, FileText } from "lucide-react";

export default function HighlightedText({
  title,
  content = "",
  keyword,
  type,
}) {
  if (!keyword?.trim()) return null;

  const safeContent = String(content || "");
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const regex = new RegExp(`(${escaped})`, "gi");
  const matches = safeContent.match(regex) || [];
  const parts = safeContent.split(regex);

  const found = matches.length > 0;

  const isMatched = type === "matched";

  return (
    <div className="panel animate-fade-in p-4 sm:p-5">
      {/* Header */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <FileText size={17} className="text-indigo-400" />

          <h4 className="text-sm font-bold text-white">
            {title}
          </h4>
        </div>

        <span
          className={`w-fit max-w-full break-all rounded-md px-2.5 py-1.5 text-xs ${
            isMatched
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-amber-500/10 text-amber-400"
          }`}
        >
          Highlighting: {keyword}
        </span>
      </div>

      {/* Content */}
      {!found ? (
        <div className="flex items-start gap-2 rounded-xl bg-slate-950 p-4 text-sm text-slate-400">
          <SearchX
            size={18}
            className="mt-0.5 shrink-0 text-slate-500"
          />

          <p>
            This keyword does not appear in the selected text.
          </p>
        </div>
      ) : (
        <>
          <div className="mb-3 flex items-center gap-2 text-xs text-slate-500">
            <Search size={14} />

            <span>
              Found {matches.length} occurrence
              {matches.length !== 1 ? "s" : ""} of this keyword.
            </span>
          </div>

          <div className="max-h-64 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs leading-7 text-slate-400 custom-scrollbar sm:p-4 sm:text-sm">
            {parts.map((part, index) =>
              index % 2 === 1 ? (
                <mark
                  key={index}
                  className={`rounded px-1 font-bold ${
                    isMatched
                      ? "bg-emerald-400/25 text-emerald-300"
                      : "bg-amber-400/25 text-amber-300"
                  }`}
                >
                  {part}
                </mark>
              ) : (
                <span key={index}>{part}</span>
              )
            )}
          </div>

          <p className="mt-3 text-xs text-slate-500">
            {isMatched
              ? "This keyword was found in your resume."
              : "Consider naturally including this keyword in your resume if it reflects your actual skills or experience."}
          </p>
        </>
      )}
    </div>
  );
}
