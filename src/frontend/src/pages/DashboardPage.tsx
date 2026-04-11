import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  Globe,
  Mail,
  MessageSquare,
  Scan,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import Layout from "../components/Layout";
import { useScanHistory, useSubmitScan } from "../hooks/useScanner";
import type { ScanType, Verdict } from "../types";

// ─────────────────────────────────────────────
// Verdict badge config
// ─────────────────────────────────────────────
const verdictConfig: Record<
  Verdict,
  { label: string; className: string; Icon: typeof ShieldCheck }
> = {
  Safe: {
    label: "Safe",
    className: "verdict-safe-bg verdict-safe",
    Icon: ShieldCheck,
  },
  Suspicious: {
    label: "Suspicious",
    className: "verdict-suspicious-bg verdict-suspicious",
    Icon: ShieldAlert,
  },
  Phishing: {
    label: "Phishing",
    className: "bg-destructive/15 text-destructive border-destructive/30",
    Icon: ShieldX,
  },
};

// ─────────────────────────────────────────────
// Tab config
// ─────────────────────────────────────────────
const TABS: {
  id: ScanType;
  label: string;
  Icon: typeof Globe;
  placeholder: string;
  multi: boolean;
}[] = [
  {
    id: "url",
    label: "URL",
    Icon: Globe,
    placeholder: "Enter a URL to scan (e.g., https://suspicious-site.com)",
    multi: false,
  },
  {
    id: "email",
    label: "Email",
    Icon: Mail,
    placeholder: "Paste email content here…",
    multi: true,
  },
  {
    id: "sms",
    label: "SMS",
    Icon: MessageSquare,
    placeholder: "Paste SMS message here…",
    multi: true,
  },
];

// ─────────────────────────────────────────────
// Scanning overlay (pulsing rings)
// ─────────────────────────────────────────────
function ScanningOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 rounded-xl flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-10"
    >
      <div className="relative flex items-center justify-center mb-5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-primary/60"
            style={{ width: 40 + i * 32, height: 40 + i * 32 }}
            animate={{ scale: [1, 1.18, 1], opacity: [0.7, 0.2, 0.7] }}
            transition={{
              duration: 1.8,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.35,
              ease: "easeInOut",
            }}
          />
        ))}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center glow-blue z-10"
        >
          <Scan className="w-5 h-5 text-white" />
        </motion.div>
      </div>
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.4, repeat: Number.POSITIVE_INFINITY }}
        className="text-sm font-display font-semibold gradient-text"
      >
        Analyzing with AI…
      </motion.p>
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// Recent scan card
// ─────────────────────────────────────────────
function RecentScanCard({
  scan,
  index,
  onClick,
}: {
  scan: {
    id: string;
    scanType: ScanType;
    content: string;
    verdict: Verdict;
    riskScore: number;
  };
  index: number;
  onClick: () => void;
}) {
  const { label, className, Icon } = verdictConfig[scan.verdict];
  const typeIcon: Record<ScanType, typeof Globe> = {
    url: Globe,
    email: Mail,
    sms: MessageSquare,
  };
  const TypeIcon = typeIcon[scan.scanType];

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      whileHover={{ y: -2 }}
      onClick={onClick}
      className="w-full text-left rounded-xl border border-border bg-card p-4 card-hover-glow transition-smooth"
      data-ocid={`recent-scan-row-${scan.id}`}
    >
      <div className="flex items-start justify-between gap-3 min-w-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center shrink-0">
            <TypeIcon className="w-4 h-4 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-0.5">
              {scan.scanType}
            </p>
            <p className="text-sm text-foreground truncate font-body">
              {scan.content}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-muted-foreground tabular-nums">
            {scan.riskScore}/100
          </span>
          <Badge
            variant="outline"
            className={`text-xs font-semibold flex items-center gap-1 ${className}`}
          >
            <Icon className="w-3 h-3" />
            {label}
          </Badge>
        </div>
      </div>
    </motion.button>
  );
}

// ─────────────────────────────────────────────
// Main Dashboard
// ─────────────────────────────────────────────
export default function DashboardPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ScanType>("url");
  const [inputValues, setInputValues] = useState<Record<ScanType, string>>({
    url: "",
    email: "",
    sms: "",
  });
  const [scanError, setScanError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  const submitScan = useSubmitScan();
  const { data: history = [] } = useScanHistory();
  const recentScans = history.slice(0, 3);

  const principal = identity?.getPrincipal().toString() ?? "";
  const shortPrincipal = principal
    ? `${principal.slice(0, 6)}…${principal.slice(-4)}`
    : "";

  const currentTab = TABS.find((t) => t.id === activeTab)!;
  const currentInput = inputValues[activeTab];
  const isScanning = submitScan.isPending;

  function handleTabChange(tab: ScanType) {
    setActiveTab(tab);
    setScanError(null);
  }

  function handleInput(value: string) {
    setInputValues((prev) => ({ ...prev, [activeTab]: value }));
    setScanError(null);
  }

  async function handleScan() {
    const content = currentInput.trim();
    if (!content) {
      setScanError("Please enter content to scan.");
      return;
    }
    setScanError(null);
    try {
      const result = await submitScan.mutateAsync({
        scanType: activeTab,
        content,
      });
      navigate({ to: "/report/$reportId", params: { reportId: result.id } });
    } catch {
      setScanError("Scan failed. Please try again.");
    }
  }

  return (
    <Layout>
      <div className="min-h-screen bg-grid bg-background py-10 px-4">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* ── Welcome header ── */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex items-center justify-between flex-wrap gap-3"
          >
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Welcome back
                {shortPrincipal && (
                  <span className="text-muted-foreground font-mono text-base ml-2 font-normal">
                    ({shortPrincipal})
                  </span>
                )}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                Scan URLs, emails, or SMS for phishing threats instantly.
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/25">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-xs font-semibold text-primary font-display">
                Protected
              </span>
            </div>
          </motion.div>

          {/* ── Scanner card ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative rounded-xl border border-border bg-card overflow-hidden"
            data-ocid="scanner-card"
          >
            {/* Top gradient bar */}
            <div className="h-0.5 w-full gradient-bg" />

            <div className="p-6 md:p-8 space-y-6">
              {/* Tabs */}
              <div
                className="relative flex gap-1 bg-secondary/50 rounded-lg p-1 w-fit"
                data-ocid="scanner-tabs"
              >
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`relative z-10 flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-semibold font-display transition-colors duration-200 ${
                      activeTab === tab.id
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    data-ocid={`tab-${tab.id}`}
                  >
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 gradient-bg rounded-md glow-blue-sm"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 36,
                        }}
                      />
                    )}
                    <tab.Icon className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Input area with AnimatePresence */}
              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.22 }}
                  >
                    {currentTab.multi ? (
                      <textarea
                        ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                        rows={5}
                        value={currentInput}
                        onChange={(e) => handleInput(e.target.value)}
                        placeholder={currentTab.placeholder}
                        disabled={isScanning}
                        className="w-full rounded-lg border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground font-body resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/60 transition-smooth disabled:opacity-50"
                        data-ocid="scan-input"
                      />
                    ) : (
                      <input
                        ref={inputRef as React.RefObject<HTMLInputElement>}
                        type="text"
                        value={currentInput}
                        onChange={(e) => handleInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleScan()}
                        placeholder={currentTab.placeholder}
                        disabled={isScanning}
                        className="w-full rounded-lg border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/60 transition-smooth disabled:opacity-50"
                        data-ocid="scan-input"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Scanning overlay */}
                <AnimatePresence>
                  {isScanning && <ScanningOverlay />}
                </AnimatePresence>
              </div>

              {/* Error card */}
              <AnimatePresence>
                {scanError && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                    transition={{ duration: 0.22 }}
                    className="flex items-center gap-3 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3"
                    data-ocid="scan-error"
                  >
                    <ShieldX className="w-4 h-4 text-destructive shrink-0" />
                    <p className="text-sm text-destructive font-body">
                      {scanError}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Scan button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  type="button"
                  onClick={handleScan}
                  disabled={isScanning || !currentInput.trim()}
                  className="w-full h-12 text-base font-display font-semibold gradient-bg border-0 text-white glow-blue hover:opacity-90 transition-smooth disabled:opacity-40 disabled:cursor-not-allowed"
                  data-ocid="scan-submit"
                >
                  {isScanning ? (
                    <span className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "linear",
                        }}
                        className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                      />
                      Analyzing…
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Scan Now
                    </span>
                  )}
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* ── Recent scans section ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <h2 className="font-display font-semibold text-foreground text-lg">
                Recent Scans
              </h2>
              {recentScans.length > 0 && (
                <Badge variant="secondary" className="text-xs font-mono">
                  {recentScans.length}
                </Badge>
              )}
            </div>

            {recentScans.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="rounded-xl border border-border bg-card/60 py-12 flex flex-col items-center gap-4 text-center"
                data-ocid="empty-state"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                  className="w-14 h-14 rounded-full gradient-glow-bg border border-primary/20 flex items-center justify-center"
                >
                  <Shield className="w-7 h-7 text-primary" />
                </motion.div>
                <div>
                  <p className="font-display font-semibold text-foreground mb-1">
                    No scans yet
                  </p>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    Start by scanning a URL, email, or SMS message.
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="space-y-3" data-ocid="recent-scans-list">
                {recentScans.map((scan, index) => (
                  <RecentScanCard
                    key={scan.id}
                    scan={scan}
                    index={index}
                    onClick={() =>
                      navigate({
                        to: "/report/$reportId",
                        params: { reportId: scan.id },
                      })
                    }
                  />
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
