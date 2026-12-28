
import {
  Check,
  AlertCircle,
  MousePointerClick,
  Search,
  X,
} from "lucide-react";

function KeywordList({
  title,
  items = [],
  selectedKeyword,
  onSelect,
  type,
}) {
  const matched = type === "matched";

  const styles = matched
    ? {
        icon: "text-emerald-400",
        badge: "bg-emerald-500/10 text-emerald-400",
        active:
          "border-emerald-400 bg-emerald-500/20 text-emerald-300 shadow-sm shadow-emerald-500/10",
        inactive:
          "border-emerald-500/20 bg-emerald-500/5 text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/10",
      }
    : {
        icon: "text-amber-400",
        badge: "bg-amber-500/10 text-amber-400",
        active:
          "border-amber-400 bg-amber-500/20 text-amber-300 shadow-sm shadow-amber-500/10",
        inactive:
          "border-amber-500/20 bg-amber-500/5 text-amber-400 hover:border-amber-500/50 hover:bg-amber-500/10",
      };

  return (
    <div
      className={`min-w-0 rounded-xl border p-4 ${
        matched
          ? "border-emerald-500/10 bg-slate-950/60"
          : "border-amber-500/10 bg-slate-950/60"
      }`}
    >
      {/* List Header */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          {matched ? (
            <Check size={17} className={styles.icon} />
          ) : (
            <AlertCircle size={17} className={styles.icon} />
          )}

          <h4 className="truncate text-sm font-bold text-slate-200">
            {title}
          </h4>
        </div>

        <span
          className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-bold ${styles.badge}`}
        >
          {items.length}
        </span>
      </div>

      {/* Keywords */}
      <div className="flex flex-wrap gap-2">
        {items.length === 0 ? (
          <p className="text-xs leading-6 text-slate-500">
            No keywords found in this category.
          </p>
        ) : (
          items.map((item) => {
            const active = selectedKeyword === item;

            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(active ? "" : item)}
                className={`max-w-full break-words rounded-lg border px-3 py-2 text-left text-xs font-medium transition duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950 ${
                  active ? styles.active : styles.inactive
                }`}
              >
                {item}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

export default function KeywordMatrix({
  matchedSkills = [],
  missingKeywords = [],
  selectedKeyword,
  onSelect,
}) {
  const totalKeywords =
    matchedSkills.length + missingKeywords.length;

  const matchPercentage =
    totalKeywords > 0
      ? Math.round((matchedSkills.length / totalKeywords) * 100)
      : 0;

  return (
    <div className="panel min-w-0 rounded-2xl p-4 sm:p-6">

      {/* Section Header */}
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

        <div>
          <div className="flex items-center gap-2">
            <Search size={18} className="text-indigo-400" />

            <h3 className="font-bold text-white sm:text-base">
              Keyword Gap Analysis
            </h3>
          </div>

          <p className="mt-2 text-xs leading-5 text-slate-500">
            Compare your resume against the job requirements.
          </p>
        </div>

        {totalKeywords > 0 && (
          <div className="w-fit rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Keyword Match
            </p>

            <p className="mt-1 text-lg font-bold text-white">
              {matchPercentage}%
            </p>
          </div>
        )}
      </div>

      {/* Match Progress */}
      {totalKeywords > 0 && (
        <div className="mb-5">
          <div className="mb-2 flex justify-between text-[10px] text-slate-500">
            <span>Matched keywords</span>
            <span>
              {matchedSkills.length} of {totalKeywords}
            </span>
          </div>

          <div
            className="h-2 overflow-hidden rounded-full bg-slate-800"
            role="progressbar"
            aria-label="Matched keyword percentage"
            aria-valuenow={matchPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-700"
              style={{ width: `${matchPercentage}%` }}
            />
          </div>
        </div>
      )}

      {/* Keyword Lists */}
      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">

        <KeywordList
          title="Matched Skills"
          items={matchedSkills}
          selectedKeyword={selectedKeyword}
          onSelect={onSelect}
          type="matched"
        />

        <KeywordList
          title="Missing Keywords"
          items={missingKeywords}
          selectedKeyword={selectedKeyword}
          onSelect={onSelect}
          type="missing"
        />

      </div>

      {/* Selection Information */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

        <div className="flex items-start gap-2 text-xs leading-5 text-slate-500">
          <MousePointerClick
            size={15}
            className="mt-0.5 shrink-0 text-indigo-400"
          />

          <span>
            Click a keyword to highlight it in your resume and job description.
          </span>
        </div>

        {selectedKeyword && (
          <button
            type="button"
            onClick={() => onSelect("")}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <X size={13} />
            Clear selection
          </button>
        )}

      </div>
    </div>
  );
}
