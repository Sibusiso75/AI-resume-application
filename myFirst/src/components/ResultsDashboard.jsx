
import {
  Sparkles,
  FileCheck2,
  Target,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import ScoreRing from "./ScoreRing";
import KeywordMatrix from "./KeywordMatrix";
import SuggestionCard from "./SuggestionCard";
import HighlightedText from "./HighlightedText";

export default function ResultsDashboard({
  results,
  resume,
  jobDescription,
  selectedKeyword,
  onSelectKeyword,
}) {
  const matchedSkills = results?.matchedSkills || [];
  const missingKeywords = results?.missingKeywords || [];
  const suggestions = results?.suggestions || [];

  const score = Number(results?.score) || 0;

  const keywordType = matchedSkills.includes(selectedKeyword)
    ? "matched"
    : "missing";

  return (
    <section
      id="results"
      className="mt-8 space-y-6 scroll-mt-24 animate-slide-up sm:mt-10 sm:space-y-7"
    >

      {/* Dashboard Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-2">
            <Sparkles size={17} className="shrink-0 text-indigo-400" />

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400 sm:text-xs">
              AI Analysis Report
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Your Match Results
          </h2>

          <p className="mt-2 max-w-xl text-xs leading-6 text-slate-400 sm:text-sm">
            Here's how your resume compares with the target position.
            Explore your strengths and discover areas to improve.
          </p>
        </div>

        <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-xs font-semibold text-emerald-400">
          <FileCheck2 size={15} />
          Analysis complete
        </div>
      </div>

      {/* Match Score and Overview */}
      <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-[0.8fr_1.2fr]">

        <div className="min-w-0">
          <ScoreRing score={score} />
        </div>

        <div className="panel flex min-w-0 flex-col justify-between rounded-2xl p-5 sm:p-6">

          <div>
            <div className="mb-4 flex items-center gap-2 text-indigo-400">
              <Target size={20} />

              <span className="text-sm font-bold">
                Match Overview
              </span>
            </div>

            <h3 className="text-lg font-bold leading-snug text-white sm:text-xl">
              {score >= 75
                ? "You're looking like a strong candidate!"
                : score >= 50
                ? "You're getting closer!"
                : "There's room to improve."}
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              {results?.summary || "Your resume analysis is complete."}
            </p>
          </div>

          {/* Skill Statistics */}
          <div className="mt-6 grid grid-cols-2 gap-3">

            <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-3 sm:p-4">
              <div className="mb-2 flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400" />

                <span className="text-[10px] font-semibold text-slate-400 sm:text-xs">
                  Matched
                </span>
              </div>

              <p className="text-2xl font-extrabold text-emerald-400 sm:text-3xl">
                {matchedSkills.length}
              </p>

              <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                Matched skills
              </p>
            </div>

            <div className="rounded-xl border border-amber-500/10 bg-amber-500/5 p-3 sm:p-4">
              <div className="mb-2 flex items-center gap-2">
                <AlertCircle size={15} className="text-amber-400" />

                <span className="text-[10px] font-semibold text-slate-400 sm:text-xs">
                  Missing
                </span>
              </div>

              <p className="text-2xl font-extrabold text-amber-400 sm:text-3xl">
                {missingKeywords.length}
              </p>

              <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                Missing keywords
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Keyword Analysis */}
      <div className="min-w-0">
        <KeywordMatrix
          matchedSkills={matchedSkills}
          missingKeywords={missingKeywords}
          selectedKeyword={selectedKeyword}
          onSelect={onSelectKeyword}
        />
      </div>

      {/* Keyword Highlighting */}
      {selectedKeyword && (
        <div className="space-y-3">

          <div>
            <h3 className="text-sm font-bold text-white sm:text-base">
              Keyword Comparison
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              See where "{selectedKeyword}" appears in your documents.
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">

            <HighlightedText
              title="Your Resume"
              content={resume}
              keyword={selectedKeyword}
              type={keywordType}
            />

            <HighlightedText
              title="Job Description"
              content={jobDescription}
              keyword={selectedKeyword}
              type={keywordType}
            />

          </div>
        </div>
      )}

      {/* Improvement Suggestions */}
      <div className="panel min-w-0 rounded-2xl p-4 sm:p-6">

        <div className="mb-5 flex items-start gap-3">

          <div className="shrink-0 rounded-xl bg-amber-500/10 p-2.5 text-amber-400">
            <Lightbulb size={21} />
          </div>

          <div className="min-w-0">
            <h3 className="font-bold text-white sm:text-base">
              Actionable Improvements
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Practical suggestions to strengthen your resume for this role.
            </p>
          </div>
        </div>

        {suggestions.length > 0 ? (
          <div className="space-y-3">
            {suggestions.map((suggestion, index) => (
              <SuggestionCard
                key={index}
                suggestion={suggestion}
                index={index}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-slate-800 bg-slate-950/50 p-4 text-sm text-slate-400">
            No improvement suggestions are available for this analysis.
          </p>
        )}

        <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/50 p-3 sm:p-4">
          <p className="text-xs leading-6 text-slate-500">
            <span className="font-semibold text-slate-300">
              Important:
            </span>{" "}
            Suggestions are examples. Only include skills and experience
            that accurately represent your actual qualifications.
          </p>
        </div>

      </div>

      {/* Disclaimer */}
      <p className="px-2 text-center text-[10px] leading-5 text-slate-600 sm:text-xs">
        Match scores are estimates, not guarantees of employment or ATS approval.
      </p>

    </section>
  );
}
