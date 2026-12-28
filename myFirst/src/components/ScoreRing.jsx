
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  TrendingUp,
  AlertCircle,
  Target,
} from "lucide-react";

export default function ScoreRing({ score }) {
  const radius = 66;
  const circumference = 2 * Math.PI * radius;

  const safeScore = Math.min(
    100,
    Math.max(0, Number(score) || 0)
  );

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(safeScore);
    }, 150);

    return () => clearTimeout(timer);
  }, [safeScore]);

  const getColor = () => {
    if (safeScore >= 75) return "#10b981";
    if (safeScore >= 50) return "#6366f1";
    return "#f59e0b";
  };

  const getStatus = () => {
    if (safeScore >= 75) {
      return {
        label: "Strong Match",
        description: "Your resume aligns well with this role.",
        icon: CheckCircle2,
        color: "text-emerald-400",
        background: "bg-emerald-500/10",
      };
    }

    if (safeScore >= 50) {
      return {
        label: "Moderate Match",
        description: "There are opportunities to improve.",
        icon: Target,
        color: "text-indigo-400",
        background: "bg-indigo-500/10",
      };
    }

    return {
      label: "Needs Improvement",
      description: "Consider strengthening your resume.",
      icon: AlertCircle,
      color: "text-amber-400",
      background: "bg-amber-500/10",
    };
  };

  const status = getStatus();
  const StatusIcon = status.icon;

  return (
    <div className="panel flex h-full min-w-0 flex-col items-center justify-center rounded-2xl p-5 sm:p-6">

      {/* Header */}
      <div className="mb-5 flex w-full items-center justify-between">
        <h3 className="text-sm font-bold text-white sm:text-base">
          Match Score
        </h3>

        <TrendingUp
          size={18}
          className={status.color}
        />
      </div>

      {/* Score Ring */}
      <div className="relative flex h-40 w-40 items-center justify-center sm:h-44 sm:w-44">

        <svg
          viewBox="0 0 160 160"
          className="h-full w-full -rotate-90 overflow-visible"
          role="img"
          aria-label={`Resume compatibility score: ${safeScore}%`}
        >
          {/* Background Ring */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="#1e293b"
            strokeWidth="11"
            fill="none"
          />

          {/* Progress Ring */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke={getColor()}
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={
              circumference -
              (progress / 100) * circumference
            }
            className="transition-all duration-[1500ms] ease-out"
            style={{
              filter: `drop-shadow(0 0 6px ${getColor()}55)`,
            }}
          />
        </svg>

        {/* Center Score */}
        <div className="absolute text-center">
          <div className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {safeScore}
            <span className="text-xl text-slate-400 sm:text-2xl">
              %
            </span>
          </div>

          <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Compatibility
          </p>
        </div>
      </div>

      {/* Status */}
      <div className={`mt-5 flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${status.background} ${status.color}`}>
        <StatusIcon size={15} />
        {status.label}
      </div>

      {/* Description */}
      <p className="mt-3 max-w-[230px] text-center text-xs leading-5 text-slate-500">
        {status.description}
      </p>

    </div>
  );
}
