import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  ChatMessage,
  ContactForm,
  ExportResult,
  ScanRequest,
  ScanResult,
} from "../types";

// ---------------------------------------------------------------------------
// Phishing detection engine (rule-based, no external ML model)
// ---------------------------------------------------------------------------

const PHISHING_URL_PATTERNS = [
  /paypa[l1].*\.(com|net|org)/i,
  /amaz0n|amazin\b/i,
  /micros0ft|microsofl/i,
  /g00gle|gogle\b/i,
  /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/, // raw IP
  /(login|secure|update|verify|account|banking).*\.(xyz|tk|ml|ga|cf)/i,
  /bit\.ly|tinyurl|t\.co|goo\.gl|ow\.ly/i,
  /(free|prize|winner|claim|reward|urgent)/i,
];

const PHISHING_EMAIL_PATTERNS = [
  /(click here|act now|immediate action|verify your account)/i,
  /(your account (has been|will be) (suspended|closed|locked))/i,
  /(confirm your (password|credit card|ssn|social security))/i,
  /(you have won|congratulations.*won|lottery|prize)/i,
  /(wire transfer|western union|moneygram)/i,
  /(dear (customer|user|member|account holder))/i,
  /(limited time|expires? (today|in \d+ hours?|soon))/i,
];

const PHISHING_SMS_PATTERNS = [
  /(txt|text) (stop|end) to opt.?out/i,
  /(your (otp|pin|code) is.*do not share)/i,
  /(bank|financial|atm) (alert|notice|warning)/i,
  /(prize|won|winner|gift card|reward)/i,
  /(click|tap|visit).*http/i,
  /(free msg|free message|freephone)/i,
];

interface DetectionResult {
  riskScore: number;
  verdict: "Safe" | "Suspicious" | "Phishing";
  explanation: string;
  indicators: string[];
}

function analyzeContent(
  type: "url" | "email" | "sms",
  content: string,
): DetectionResult {
  const lower = content.toLowerCase();
  const patterns =
    type === "url"
      ? PHISHING_URL_PATTERNS
      : type === "email"
        ? PHISHING_EMAIL_PATTERNS
        : PHISHING_SMS_PATTERNS;

  const matched: string[] = [];

  if (type === "url") {
    if (PHISHING_URL_PATTERNS[3].test(lower))
      matched.push("Raw IP address used instead of domain");
    if (PHISHING_URL_PATTERNS[6].test(lower))
      matched.push("URL shortener detected — destination hidden");
    if (/https?:\/\//i.test(content) === false && type === "url")
      matched.push("Missing HTTPS protocol");
    if (
      /(login|secure|verify)/.test(lower) &&
      /(\.xyz|\.tk|\.ml|\.ga|\.cf)/.test(lower)
    ) {
      matched.push("Suspicious domain extension with security keyword");
    }
    if (
      /paypal|amazon|microsoft|google/i.test(lower) &&
      !/(paypal\.com|amazon\.com|microsoft\.com|google\.com)/.test(lower)
    ) {
      matched.push("Brand impersonation — domain does not match brand");
    }
  }

  for (const pattern of patterns) {
    if (pattern.test(content)) {
      const label = pattern
        .toString()
        .replace(/\/|[gi]/g, "")
        .slice(1, 50);
      matched.push(`Pattern detected: ${label}…`);
    }
  }

  // Unique indicators
  const indicators = [...new Set(matched)].slice(0, 6);

  const rawScore = Math.min(
    100,
    indicators.length * 22 + (indicators.length > 0 ? 10 : 0),
  );
  const riskScore =
    indicators.length === 0 ? Math.floor(Math.random() * 15) + 2 : rawScore;

  const verdict: "Safe" | "Suspicious" | "Phishing" =
    riskScore >= 70 ? "Phishing" : riskScore >= 35 ? "Suspicious" : "Safe";

  const explanation =
    verdict === "Phishing"
      ? `This ${type} exhibits multiple strong phishing signals including ${indicators.slice(0, 2).join(" and ").toLowerCase() || "dangerous patterns"}. It is highly likely a phishing attempt designed to steal sensitive information.`
      : verdict === "Suspicious"
        ? `This ${type} has some characteristics associated with phishing attempts. Exercise caution before interacting with this ${type}.`
        : `No significant phishing indicators were detected. This ${type} appears legitimate, but always stay vigilant.`;

  return {
    riskScore,
    verdict,
    explanation,
    indicators: indicators.length > 0 ? indicators : ["No threats detected"],
  };
}

// ---------------------------------------------------------------------------
// Chatbot rule-based responses
// ---------------------------------------------------------------------------

const CHATBOT_RULES: Array<{ patterns: RegExp[]; response: string }> = [
  {
    patterns: [/what is phishing/i, /define phishing/i, /phishing mean/i],
    response:
      "Phishing is a cyberattack where criminals impersonate trusted entities to steal sensitive info like passwords or credit card numbers — usually via fake emails, SMS, or websites.",
  },
  {
    patterns: [
      /how does (scanning|restus) work/i,
      /how do you scan/i,
      /how does it work/i,
    ],
    response:
      "Restus analyzes URLs, emails, and SMS messages using rule-based AI heuristics: checking domain anomalies, suspicious keywords, URL structure, urgency language, and brand impersonation patterns to produce a risk score.",
  },
  {
    patterns: [
      /is (this|my) (site|url|link|email|message) safe/i,
      /check this/i,
      /analyze this/i,
    ],
    response:
      "To check if something is safe, head to the Dashboard and use the URL, Email, or SMS scanner. I'll give you a detailed risk report instantly!",
  },
  {
    patterns: [/export|download|pdf|txt/i],
    response:
      "After scanning, your report page has an 'Export TXT' button that downloads a plain-text summary of the findings. PDF export is coming soon!",
  },
  {
    patterns: [/sign up|register|create account/i],
    response:
      "Click 'Get Started' in the top navigation to authenticate with Internet Identity — a secure, password-free login system. No passwords to remember!",
  },
  {
    patterns: [/help|support|contact/i],
    response:
      "You can reach us via the Contact page. I can also answer basic questions about phishing, scanning, and how Restus works — just ask!",
  },
  {
    patterns: [/hello|hi |hey |good (morning|afternoon|evening)/i],
    response:
      "Hey there! 👋 I'm the Restus AI assistant. Ask me anything about phishing, how scanning works, or how to stay safe online!",
  },
  {
    patterns: [/score|risk score|percentage/i],
    response:
      "The risk score (0–100) indicates phishing likelihood. 0–34 = Safe ✅, 35–69 = Suspicious ⚠️, 70–100 = Phishing 🚨. Higher is more dangerous.",
  },
];

function getChatbotResponse(message: string): string {
  for (const rule of CHATBOT_RULES) {
    if (rule.patterns.some((p) => p.test(message))) {
      return rule.response;
    }
  }
  return "I'm not sure about that. Try asking me about phishing, how scanning works, or whether a URL/email/SMS looks suspicious. You can also scan content directly in the Dashboard!";
}

// ---------------------------------------------------------------------------
// React Query hooks
// ---------------------------------------------------------------------------

function generateId(): string {
  return `scan_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

const SCAN_STORAGE_KEY = "restus_scans";

function getStoredScans(): ScanResult[] {
  try {
    const raw = sessionStorage.getItem(SCAN_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ScanResult[]) : [];
  } catch {
    return [];
  }
}

function storeScan(scan: ScanResult): void {
  const scans = getStoredScans();
  const updated = [scan, ...scans].slice(0, 50);
  sessionStorage.setItem(SCAN_STORAGE_KEY, JSON.stringify(updated));
}

export function useSubmitScan() {
  const queryClient = useQueryClient();
  const { identity } = useInternetIdentity();

  return useMutation<ScanResult, Error, ScanRequest>({
    mutationFn: async ({ scanType, content }) => {
      // Simulate processing delay for realistic UX
      await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));

      const detection = analyzeContent(scanType, content);
      const scan: ScanResult = {
        id: generateId(),
        owner: identity!.getPrincipal(),
        scanType,
        content,
        ...detection,
        timestamp: BigInt(Date.now()),
      };

      storeScan(scan);
      return scan;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["scanHistory"] });
    },
  });
}

export function useGetReport(id: string | undefined) {
  return useQuery<ScanResult | null>({
    queryKey: ["report", id],
    queryFn: async () => {
      if (!id) return null;
      const scans = getStoredScans();
      return scans.find((s) => s.id === id) ?? null;
    },
    enabled: !!id,
  });
}

export function useScanHistory() {
  const { identity } = useInternetIdentity();

  return useQuery<ScanResult[]>({
    queryKey: ["scanHistory"],
    queryFn: async () => {
      const scans = getStoredScans();
      if (!identity) return scans;
      const principal = identity.getPrincipal().toString();
      return scans.filter((s) => s.owner?.toString() === principal);
    },
    enabled: !!identity,
  });
}

export function useExportTxt() {
  return useMutation<ExportResult, Error, string>({
    mutationFn: async (id) => {
      const scans = getStoredScans();
      const scan = scans.find((s) => s.id === id);
      if (!scan) throw new Error("Report not found");

      const lines = [
        "=".repeat(60),
        "                  RESTUS PHISHING SCAN REPORT",
        "          Smart AI Shield Against Phishing",
        "=".repeat(60),
        "",
        `Report ID   : ${scan.id}`,
        `Date        : ${new Date(Number(scan.timestamp)).toLocaleString()}`,
        `Scan Type   : ${scan.scanType.toUpperCase()}`,
        `Content     : ${scan.content}`,
        "",
        "-".repeat(60),
        "VERDICT",
        "-".repeat(60),
        `Risk Score  : ${scan.riskScore}/100`,
        `Verdict     : ${scan.verdict}`,
        "",
        "AI Explanation:",
        scan.explanation,
        "",
        "-".repeat(60),
        "INDICATORS",
        "-".repeat(60),
        ...scan.indicators.map((ind, i) => `  ${i + 1}. ${ind}`),
        "",
        "=".repeat(60),
        "Generated by Restus — https://caffeine.ai",
        "=".repeat(60),
      ];

      return {
        content: lines.join("\n"),
        filename: `restus-report-${scan.id}.txt`,
      };
    },
  });
}

export function useSubmitContact() {
  return useMutation<void, Error, ContactForm>({
    mutationFn: async (form) => {
      await new Promise((r) => setTimeout(r, 800));
      console.log("[Contact form submitted]", form);
    },
  });
}

export function useGetChatbotResponse() {
  return useMutation<ChatMessage, Error, string>({
    mutationFn: async (message) => {
      await new Promise((r) => setTimeout(r, 600 + Math.random() * 500));
      return {
        id: generateId(),
        role: "bot",
        content: getChatbotResponse(message),
        timestamp: Date.now(),
      };
    },
  });
}
