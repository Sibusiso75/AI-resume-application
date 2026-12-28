
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Target,
  FileSearch,
  TrendingUp,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">

      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[100px] sm:h-96 sm:w-96" />

        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-5xl text-center">

        {/* Badge */}
        <div className="mb-6 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-xs font-medium text-indigo-300 sm:px-4 sm:text-sm">
          <Sparkles size={16} className="shrink-0" />
          <span>Your next career move starts here</span>
        </div>

        {/* Main heading */}
        <h1 className="mx-auto max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl sm:leading-tight lg:text-6xl xl:text-7xl">
          Your dream job deserves more than an{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
            ordinary resume.
          </span>
        </h1>

        {/* Subheading */}
        <h2 className="mt-5 text-lg font-semibold text-slate-200 sm:text-xl lg:text-2xl">
          Make every application count.
        </h2>
        
        

        {/* Description */}
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
          Not sure whether your resume matches the job you're applying for?
          MatchLens helps you understand how your skills and experience align
          with a job description, identify missing keywords and discover
          practical ways to improve your resume.
        </p>

        {/* CTA */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#analyzer"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition duration-300 hover:-translate-y-1 hover:bg-indigo-500 hover:shadow-indigo-500/30 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950 sm:w-auto"
          >
            Analyse Your Resume

            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Benefits */}
        <div className="mx-auto mt-9 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-slate-400 sm:gap-x-8 sm:text-sm">

          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
            Identify missing skills
          </span>

          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
            Improve your resume
          </span>

          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
            Apply with confidence
          </span>
        </div>

        {/* Feature highlights */}
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 text-left sm:grid-cols-3">

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/40">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              <Target size={21} />
            </div>

            <h3 className="text-sm font-semibold text-white">
              Match Score
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              Understand how closely your resume aligns with the job.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/40">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
              <FileSearch size={21} />
            </div>

            <h3 className="text-sm font-semibold text-white">
              Keyword Analysis
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              Discover relevant skills and keywords your resume may be missing.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/40">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
              <TrendingUp size={21} />
            </div>

            <h3 className="text-sm font-semibold text-white">
              Improvement Tips
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              Get suggestions to make your resume more relevant.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
