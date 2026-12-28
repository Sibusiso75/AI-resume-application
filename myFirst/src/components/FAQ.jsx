
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What is MatchLens?",
    answer:
      "MatchLens is a resume and job description matching tool that helps job seekers understand how well their resumes align with specific job opportunities.",
  },
  {
    question: "How does MatchLens work?",
    answer:
      "Upload your resume or paste your resume text, then paste the job description. MatchLens analyses the information and displays a match score, relevant keywords, missing keywords and improvement suggestions.",
  },
  {
    question: "What file formats can I upload?",
    answer:
      "MatchLens currently supports PDF and TXT resume uploads. You can also paste your resume directly into the text area.",
  },
  {
    question: "Does a high match score guarantee that I will get the job?",
    answer:
      "No. A match score indicates how closely your resume aligns with a job description. Hiring decisions also depend on interviews, qualifications, experience and other factors.",
  },
  {
    question: "Can MatchLens improve my resume?",
    answer:
      "Yes. It provides suggestions for improving your resume wording and highlighting relevant skills and experience.",
  },
  {
    question: "Is MatchLens suitable for beginners and experienced professionals?",
    answer:
      "Yes. Whether you're applying for your first job, changing careers or looking for a more senior position, MatchLens can help you evaluate your resume against a job description.",
  },
  {
    question: "Does MatchLens guarantee that my resume will pass ATS screening?",
    answer:
      "No. MatchLens can help identify relevant keywords and potential improvements, but different employers use different applicant tracking systems and screening criteria.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="border-t border-slate-800 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">

        <div className="mb-10 text-center">
          <div className="mb-3 flex justify-center">
            <HelpCircle size={30} className="text-indigo-400" />
          </div>

          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
            Everything you need to know about using MatchLens
            to improve your job applications.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                aria-expanded={openIndex === index}
                className="flex w-full items-center justify-between gap-4 p-4 text-left text-sm font-semibold text-slate-200 transition hover:text-indigo-400 sm:p-5 sm:text-base"
              >
                <span>{faq.question}</span>

                <ChevronDown
                  size={20}
                  className={`shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180 text-indigo-400" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="border-t border-slate-800 px-4 py-4 text-sm leading-7 text-slate-400 sm:px-5">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
