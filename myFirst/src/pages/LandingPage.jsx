
import { Link } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Target,
  FileSearch,
  TrendingUp,
  FileText,
  BriefcaseBusiness,
  BrainCircuit,
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Resume Match Score",
    description:
      "Understand how closely your resume aligns with the job you're targeting.",
    color: "text-indigo-400",
    background: "bg-indigo-500/10",
  },
  {
    icon: FileSearch,
    title: "Keyword Analysis",
    description:
      "Identify important skills and keywords missing from your resume.",
    color: "text-emerald-400",
    background: "bg-emerald-500/10",
  },
  {
    icon: TrendingUp,
    title: "Improvement Suggestions",
    description:
      "Get practical suggestions to make your resume more relevant.",
    color: "text-purple-400",
    background: "bg-purple-500/10",
  },
];

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Upload your resume",
    description:
      "Upload your resume as a PDF or TXT file, or paste your resume text.",
  },
  {
    number: "02",
    icon: BriefcaseBusiness,
    title: "Add the job description",
    description:
      "Paste the job description for the position you're interested in.",
  },
  {
    number: "03",
    icon: BrainCircuit,
    title: "Discover your match",
    description:
      "Get your match score, keyword analysis and suggestions for improvement.",
  },
];

export default function LandingPage() {
  return (
    <main className="overflow-hidden bg-slate-950 text-white">

      {/* Hero */}
      <section className="relative isolate px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">

        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[100px] sm:h-96 sm:w-96" />

          <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-[100px]" />
        </div>

        <div className="mx-auto max-w-5xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-xs font-medium text-indigo-300 sm:text-sm">
            <Sparkles size={16} />
            Your next career move starts here
          </div>

          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            Your dream job deserves more than an{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              ordinary resume.
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-slate-200 sm:text-2xl">
            Make every application count.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
            Stop guessing whether your resume is right for the job.
            MatchLens uses AI to help you understand how your skills
            and experience align with a job description, identify
            missing keywords and discover ways to improve.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              to="/analyze"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition duration-300 hover:-translate-y-1 hover:bg-indigo-500 hover:shadow-indigo-500/30 focus:outline-none focus:ring-2 focus:ring-indigo-400 sm:w-auto"
            >
              Analyse Your Resume

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/register"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-7 py-4 text-sm font-semibold text-slate-200 transition hover:border-indigo-500/50 hover:bg-slate-800 sm:w-auto"
            >
              Create Free Account
            </Link>

          </div>

          <div className="mx-auto mt-9 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-slate-400 sm:text-sm">

            {[
              "Identify missing skills",
              "Improve your resume",
              "Apply with confidence",
            ].map((benefit) => (
              <span key={benefit} className="flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-emerald-400"
                />
                {benefit}
              </span>
            ))}

          </div>

        </div>
      </section>

      {/* Features */}
      <section className="border-t border-slate-800/70 bg-slate-900/30 px-4 py-20 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-6xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
              Smarter job applications
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Know where your resume stands.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
              Get useful insights before submitting your next
              job application.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/40"
                >
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${feature.background} ${feature.color}`}
                  >
                    <Icon size={24} />
                  </div>

                  <h3 className="text-lg font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* How it works */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-6xl">

          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Simple process
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              How MatchLens works
            </h2>

            <p className="mt-4 text-sm text-slate-400 sm:text-base">
              Three simple steps to better understand your job match.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-extrabold text-slate-700">
                      {step.number}
                    </span>

                    <Icon
                      size={25}
                      className="text-indigo-400"
                    />
                  </div>

                  <h3 className="mt-6 text-lg font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">

        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-900 px-6 py-14 text-center sm:px-12">

          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-[90px]" />

          <div className="relative">
            <Sparkles
              size={30}
              className="mx-auto text-indigo-400"
            />

            <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
              Ready to make your next application count?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Take the guesswork out of your job applications.
              Start understanding your resume's strengths today.
            </p>

            <Link
              to="/analyze"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Start Your Analysis
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
