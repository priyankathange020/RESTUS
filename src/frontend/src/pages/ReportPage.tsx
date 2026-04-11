import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle,
  Clock,
  Download,
  FileText,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
  Zap,
} from "lucide-react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useExportTxt, useGetReport } from "../hooks/useScanner";
import type { ScanResult, Verdict } from "../types";

// ---------------------------------------------------------------------------
// Verdict config
// ---------------------------------------------------------------------------

const VERDICT_CONFIG: Record<
  Verdict,
  {
    color: string;
    glow: string;
    bg: string;
    border: string;
    icon: React.ElementType;
    pulse: boolean;
    label: string;
  }
> = {
  Safe: {
    color: "verdict-safe",
    glow: "shadow-[0_0_24px_#22c55e66,0_0_48px_#22c55e33]",
    bg: "verdict-safe-bg",
    border: "verdict-safe-bg",
    icon: ShieldCheck,
    pulse: false,
    label: "Safe",
  },
  Suspicious: {
    color: "verdict-suspicious",
    glow: "shadow-[0_0_24px_#f59e0b66,0_0_48px_#f59e0b33]",
    bg: "verdict-suspicious-bg",
    border: "verdict-suspicious-bg",
    icon: AlertTriangle,
    pulse: false,
    label: "Suspicious",
  },
  Phishing: {
    color: "verdict-phishing",
    glow: "shadow-[0_0_24px_#ef444466,0_0_48px_#ef444433]",
    bg: "verdict-phishing-bg",
    border: "verdict-phishing-bg",
    icon: XCircle,
    pulse: true,
    label: "Phishing",
  },
};

// ---------------------------------------------------------------------------
// Score bar color
// ---------------------------------------------------------------------------

function scoreColor(score: number): string {
  if (score >= 70) return "#ef4444";
  if (score >= 35) return "#f59e0b";
  return "#22c55e";
}

// ---------------------------------------------------------------------------
// Animated score bar
// ---------------------------------------------------------------------------

function RiskScoreBar({ score }: { score: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: 1500, bounce: 0.1 });
  const color = scoreColor(score);

  useEffect(() => {
    const timer = setTimeout(() => motionVal.set(score), 200);
    return () => clearTimeout(timer);
  }, [score, motionVal]);

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      if (ref.current) {
        ref.current.style.width = `${v}%`;
        ref.current.style.boxShadow = `0 0 12px ${color}99, 0 0 24px ${color}44`;
      }
    });
    return unsub;
  }, [spring, color]);

  return (
    <div className="w-full">
      <div className="flex items-end justify-between mb-3">
        <span className="text-sm font-body text-muted-foreground uppercase tracking-wider">
          Risk Score
        </span>
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5, type: "spring" }}
          className="text-4xl font-display font-bold tabular-nums"
          style={{ color }}
        >
          {score}
          <span className="text-xl text-muted-foreground font-normal">
            /100
          </span>
        </motion.span>
      </div>
      <div className="relative h-4 rounded-full bg-secondary overflow-hidden">
        {/* gradient track */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "linear-gradient(90deg, #22c55e 0%, #f59e0b 50%, #ef4444 100%)",
          }}
        />
        {/* animated fill */}
        <div
          ref={ref}
          className="h-full rounded-full transition-none"
          style={{
            width: "0%",
            background: `linear-gradient(90deg, ${color}aa, ${color})`,
          }}
        />
        {/* tick marks */}
        <div className="absolute inset-0 flex">
          {[35, 70].map((tick) => (
            <div
              key={tick}
              className="absolute top-0 bottom-0 w-px bg-background/60"
              style={{ left: `${tick}%` }}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-between text-xs text-muted-foreground mt-1 px-px">
        <span>Safe</span>
        <span>Suspicious</span>
        <span>Phishing</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Skeleton loading
// ---------------------------------------------------------------------------

function ReportSkeleton() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      <Skeleton className="h-8 w-48 rounded-lg" />
      <Skeleton className="h-40 w-full rounded-2xl" />
      <Skeleton className="h-28 w-full rounded-2xl" />
      <Skeleton className="h-48 w-full rounded-2xl" />
      <Skeleton className="h-32 w-full rounded-2xl" />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Section animation wrapper
// ---------------------------------------------------------------------------

function Section({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Main report view
// ---------------------------------------------------------------------------

function ReportView({ report }: { report: ScanResult }) {
  const navigate = useNavigate();
  const exportTxt = useExportTxt();
  const cfg = VERDICT_CONFIG[report.verdict];
  const VerdictIcon = cfg.icon;

  const scanTypeLabel: Record<string, string> = {
    url: "URL Scan",
    email: "Email Scan",
    sms: "SMS Scan",
  };

  function handleExportTxt() {
    exportTxt.mutate(report.id, {
      onSuccess: (result) => {
        const blob = new Blob([result.content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = result.filename;
        a.click();
        URL.revokeObjectURL(url);
        toast.success("Report downloaded successfully");
      },
      onError: () => toast.error("Failed to export report"),
    });
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      {/* ── Header ── */}
      <Section delay={0}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              Scan Report
            </h1>
            <div className="flex items-center gap-2 mt-1 text-muted-foreground text-sm">
              <Clock className="w-3.5 h-3.5" />
              <span>
                {new Date(Number(report.timestamp)).toLocaleString(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </span>
            </div>
          </div>
          <Badge
            variant="secondary"
            className="self-start sm:self-auto font-body text-xs px-3 py-1 border border-border/60"
            data-ocid="scan-type-badge"
          >
            <Zap className="w-3 h-3 mr-1" />
            {scanTypeLabel[report.scanType] ?? report.scanType}
          </Badge>
        </div>
      </Section>

      {/* ── Verdict ── */}
      <Section delay={0.1}>
        <Card
          className={`p-8 flex flex-col items-center gap-4 border ${cfg.border} ${cfg.bg}`}
          data-ocid="verdict-card"
        >
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 200,
              damping: 18,
            }}
            className={`rounded-full p-5 ${cfg.bg} border ${cfg.border} ${cfg.glow}`}
          >
            {cfg.pulse ? (
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{
                  duration: 1.4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                <VerdictIcon className={`w-12 h-12 ${cfg.color}`} />
              </motion.div>
            ) : (
              <VerdictIcon className={`w-12 h-12 ${cfg.color}`} />
            )}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className={`text-4xl font-display font-black tracking-tight ${cfg.color}`}
          >
            {cfg.label}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="text-muted-foreground text-sm text-center max-w-xs"
          >
            {report.verdict === "Safe" &&
              "No significant phishing signals detected."}
            {report.verdict === "Suspicious" &&
              "Exercise caution — some phishing characteristics found."}
            {report.verdict === "Phishing" &&
              "High confidence phishing attempt — do not interact."}
          </motion.p>
        </Card>
      </Section>

      {/* ── Risk Score ── */}
      <Section delay={0.2}>
        <Card
          className="p-6 border border-border/60 bg-card"
          data-ocid="risk-score-card"
        >
          <RiskScoreBar score={report.riskScore} />
        </Card>
      </Section>

      {/* ── AI Explanation ── */}
      <Section delay={0.3}>
        <Card
          className="p-6 neon-border bg-card"
          data-ocid="ai-explanation-card"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-md gradient-bg flex items-center justify-center glow-blue-sm">
              <ShieldAlert className="w-4 h-4 text-white" />
            </div>
            <h2 className="font-display font-semibold text-foreground">
              AI Analysis
            </h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-muted-foreground leading-relaxed font-body"
          >
            {report.explanation}
          </motion.p>
        </Card>
      </Section>

      {/* ── Threat Indicators ── */}
      <Section delay={0.4}>
        <Card
          className="p-6 border border-border/60 bg-card"
          data-ocid="indicators-card"
        >
          <h2
            className={`font-display font-semibold mb-4 ${
              report.verdict === "Phishing"
                ? "verdict-phishing"
                : report.verdict === "Suspicious"
                  ? "verdict-suspicious"
                  : "verdict-safe"
            }`}
          >
            Threat Indicators
          </h2>

          {report.verdict === "Safe" &&
          report.indicators[0] === "No threats detected" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="flex items-center gap-3 py-4 verdict-safe"
              data-ocid="no-threats-state"
            >
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <span className="font-body">
                No threats detected — this content appears safe.
              </span>
            </motion.div>
          ) : (
            <ul className="space-y-2" data-ocid="indicators-list">
              {report.indicators.map((indicator, i) => (
                <motion.li
                  key={indicator}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.5 + i * 0.08,
                    duration: 0.35,
                    ease: "easeOut",
                  }}
                  className={`flex items-start gap-3 text-sm font-body py-2 px-3 rounded-lg border ${
                    report.verdict === "Phishing"
                      ? "verdict-phishing-bg verdict-phishing"
                      : report.verdict === "Suspicious"
                        ? "verdict-suspicious-bg verdict-suspicious"
                        : "verdict-safe-bg verdict-safe"
                  }`}
                  data-ocid={`indicator-row-${i}`}
                >
                  <span
                    className={`mt-0.5 w-4 h-4 flex-shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold border ${
                      report.verdict === "Phishing"
                        ? "border-[#ef4444]/60 bg-[#ef4444]/20"
                        : report.verdict === "Suspicious"
                          ? "border-[#f59e0b]/60 bg-[#f59e0b]/20"
                          : "border-[#22c55e]/60 bg-[#22c55e]/20"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 break-words">{indicator}</span>
                </motion.li>
              ))}
            </ul>
          )}
        </Card>
      </Section>

      {/* ── Content Analyzed ── */}
      <Section delay={0.5}>
        <Card
          className="p-6 border border-border/60 bg-card"
          data-ocid="content-card"
        >
          <h2 className="font-display font-semibold text-foreground mb-3">
            Content Analyzed
          </h2>
          <div className="bg-secondary/60 rounded-lg px-4 py-3 font-mono text-sm text-muted-foreground break-all line-clamp-3 border border-border/40">
            {report.content}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Scan type:{" "}
            <span className="text-foreground font-medium uppercase">
              {report.scanType}
            </span>
          </p>
        </Card>
      </Section>

      {/* ── Actions ── */}
      <Section delay={0.6}>
        <div
          className="flex flex-col sm:flex-row gap-3"
          data-ocid="report-actions"
        >
          <Button
            onClick={handleExportTxt}
            disabled={exportTxt.isPending}
            variant="outline"
            className="flex-1 border-border/60 hover:border-primary/50 hover:glow-blue-sm transition-smooth group"
            data-ocid="export-txt-btn"
          >
            {exportTxt.isPending ? (
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Download className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-200" />
            )}
            Download as TXT
          </Button>

          <Button
            onClick={() => navigate({ to: "/dashboard" })}
            className="flex-1 gradient-bg border-0 text-white font-semibold glow-blue hover:opacity-90 transition-smooth"
            data-ocid="scan-again-btn"
          >
            <FileText className="w-4 h-4 mr-2" />
            Scan Again
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate({ to: "/dashboard" })}
            className="text-muted-foreground hover:text-foreground w-full mt-1 transition-colors-smooth"
            data-ocid="back-dashboard-btn"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
            Back to Dashboard
          </Button>
        </motion.div>
      </Section>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Not found state
// ---------------------------------------------------------------------------

function ReportNotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-sm"
        data-ocid="report-not-found"
      >
        <div className="w-16 h-16 rounded-full bg-destructive/10 border border-destructive/30 flex items-center justify-center mx-auto mb-4">
          <ShieldAlert className="w-8 h-8 text-destructive" />
        </div>
        <h2 className="font-display font-bold text-xl text-foreground mb-2">
          Report Not Found
        </h2>
        <p className="text-muted-foreground text-sm mb-6">
          This report may have expired or doesn't exist. Reports are stored per
          session.
        </p>
        <Button
          onClick={() => navigate({ to: "/dashboard" })}
          className="gradient-bg border-0 text-white glow-blue"
        >
          Go to Dashboard
        </Button>
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page entry
// ---------------------------------------------------------------------------

export default function ReportPage() {
  const { reportId } = useParams({ from: "/report/$reportId" });
  const { data: report, isLoading } = useGetReport(reportId);

  if (isLoading) {
    return (
      <div
        className="min-h-screen bg-background bg-grid"
        data-ocid="report-loading"
      >
        <ReportSkeleton />
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-background bg-grid">
        <ReportNotFound />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background bg-grid" data-ocid="report-page">
      <ReportView report={report} />
    </div>
  );
}
