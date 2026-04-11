import type { Principal } from "@icp-sdk/core/principal";

export type ScanType = "url" | "email" | "sms";

export type Verdict = "Safe" | "Suspicious" | "Phishing";

export interface ScanResult {
  id: string;
  owner: Principal;
  scanType: ScanType;
  content: string;
  riskScore: number;
  verdict: Verdict;
  explanation: string;
  indicators: string[];
  timestamp: bigint;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  content: string;
  timestamp: number;
}

export interface ScanRequest {
  scanType: ScanType;
  content: string;
}

export interface ExportResult {
  content: string;
  filename: string;
}

export interface UserProfile {
  name: string;
}
