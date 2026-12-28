
import { useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  X,
  BriefcaseBusiness,
  UserRound,
  FileUp,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

export default function InputPanel({
  type,
  value,
  onChange,
  wordCount,
}) {
  const fileRef = useRef(null);

  const [fileName, setFileName] = useState("");
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [reading, setReading] = useState(false);

  const isResume = type === "resume";

  const handleFile = async (file) => {
    if (!file) return;

    setError("");
    setFileName("");

    const extension = file.name.split(".").pop().toLowerCase();

    if (!["pdf", "txt"].includes(extension)) {
      setError("Please upload a PDF or TXT file.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File is too large. Please upload a file smaller than 10 MB.");
      return;
    }

    if (file.size === 0) {
      setError("This file is empty. Please select another file.");
      return;
    }

    setReading(true);

    try {
      let text = "";

      if (extension === "txt") {
        text = await file.text();
      } else {
        const buffer = await file.arrayBuffer();

        const pdf = await pdfjsLib.getDocument({
          data: new Uint8Array(buffer),
        }).promise;

        const pages = [];

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();

          const pageText = content.items
            .map((item) => item.str)
            .join(" ");

          pages.push(pageText);
        }

        text = pages.join("\n\n");
      }

      if (!text.trim()) {
        throw new Error(
          "No readable text was found. Your PDF may be scanned or image-based."
        );
      }

      onChange(text);
      setFileName(file.name);
    } catch (err) {
      console.error("File upload error:", err);

      setError(
        err.message || "Unable to read this file. Please try another one."
      );
    } finally {
      setReading(false);
    }
  };

  const clearFile = () => {
    setFileName("");
    setError("");
    onChange("");

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);

    const file = e.dataTransfer.files?.[0];

    if (file) {
      handleFile(file);
    }
  };

  return (
    <section className="panel flex min-w-0 flex-col rounded-2xl p-4 sm:p-6">

      {/* Panel Header */}
      <div className="mb-5 flex min-w-0 items-center justify-between gap-3">

        <div className="flex min-w-0 items-center gap-3">
          <div
            className={`shrink-0 rounded-xl p-2.5 ${
              isResume
                ? "bg-indigo-500/10 text-indigo-400"
                : "bg-emerald-500/10 text-emerald-400"
            }`}
          >
            {isResume ? (
              <UserRound size={20} />
            ) : (
              <BriefcaseBusiness size={20} />
            )}
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold text-white sm:text-base">
              {isResume ? "Your Resume" : "Job Description"}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {isResume
                ? "Upload or paste your experience"
                : "Paste the job you're targeting"}
            </p>
          </div>
        </div>

        {isResume ? (
          <span className="shrink-0 rounded-lg bg-indigo-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-400">
            PDF / TXT
          </span>
        ) : (
          <span className="shrink-0 rounded-lg bg-slate-800 px-2.5 py-1.5 text-[10px] font-medium text-slate-400 sm:text-xs">
            {wordCount} words
          </span>
        )}
      </div>

      {/* Resume Upload */}
      {isResume && (
        <>
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,.txt,application/pdf,text/plain"
            className="hidden"
            onChange={(e) => {
              handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />

          <div
            role="button"
            tabIndex={0}
            aria-label="Upload resume PDF or TXT file"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setDragging(false);
            }}
            onDrop={handleDrop}
            onClick={() => {
              if (!reading) fileRef.current?.click();
            }}
            className={`mb-4 cursor-pointer rounded-xl border-2 border-dashed p-5 text-center transition duration-300 sm:p-7 ${
              dragging
                ? "border-indigo-400 bg-indigo-500/10"
                : "border-slate-700 bg-slate-950/60 hover:border-indigo-500/60 hover:bg-indigo-500/5"
            } ${reading ? "pointer-events-none opacity-60" : ""}`}
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
              {reading ? (
                <UploadCloud size={24} className="animate-bounce" />
              ) : (
                <UploadCloud size={24} />
              )}
            </div>

            <p className="text-sm font-semibold text-slate-200">
              {reading
                ? "Reading your resume..."
                : dragging
                ? "Drop your file here"
                : "Upload your resume"}
            </p>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Drag and drop or click to browse
            </p>

            <p className="mt-1 text-[10px] text-slate-600">
              PDF or TXT · Maximum 10 MB
            </p>
          </div>

          {/* Uploaded File */}
          {fileName && (
            <div className="mb-3 flex min-w-0 items-center justify-between gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">

              <div className="flex min-w-0 items-center gap-2">
                <FileText
                  size={17}
                  className="shrink-0 text-emerald-400"
                />

                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-slate-200">
                    {fileName}
                  </p>

                  <p className="mt-1 flex items-center gap-1 text-[10px] text-emerald-400">
                    <CheckCircle2 size={12} />
                    Successfully uploaded
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={clearFile}
                aria-label="Remove uploaded resume"
                className="shrink-0 rounded-lg p-2 text-slate-500 transition hover:bg-rose-500/10 hover:text-rose-400"
              >
                <X size={17} />
              </button>
            </div>
          )}

          {/* Upload Error */}
          {error && (
            <div className="mb-3 flex items-start gap-2 rounded-xl border border-rose-500/20 bg-rose-500/5 p-3">
              <AlertCircle
                size={16}
                className="mt-0.5 shrink-0 text-rose-400"
              />

              <p className="text-xs leading-5 text-rose-400">
                {error}
              </p>
            </div>
          )}
        </>
      )}

      {/* Textarea Label */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <label
          htmlFor={`input-${type}`}
          className="text-[10px] font-bold tracking-wider text-slate-400 sm:text-xs"
        >
          {isResume ? "RESUME CONTENT" : "TARGET JOB DETAILS"}
        </label>

        <span className="text-[10px] text-slate-600">
          Editable
        </span>
      </div>

      {/* Textarea */}
      <textarea
        id={`input-${type}`}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
        }}
        placeholder={
          isResume
            ? "Paste your resume here, including your summary, skills, work experience and education..."
            : "Paste the complete job description here, including responsibilities and requirements..."
        }
        spellCheck="true"
        className="input-field custom-scrollbar min-h-[280px] w-full min-w-0 flex-1 resize-y font-mono text-xs leading-6 sm:min-h-[380px] sm:text-sm lg:min-h-[420px]"
      />

      {/* Footer */}
      <div className="mt-3 flex items-center justify-between gap-2 text-[10px] text-slate-500 sm:text-xs">

        <span>
          {value.trim()
            ? value.trim().split(/\s+/).length
            : 0}{" "}
          words
        </span>

        {isResume && (
          <span className="flex items-center gap-1">
            <FileUp size={13} />
            PDF / TXT supported
          </span>
        )}
      </div>

    </section>
  );
}
