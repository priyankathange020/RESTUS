import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = Principal;
export type Timestamp = bigint;
export interface ScanResult {
    id: ScanId;
    content: string;
    scanType: string;
    owner: UserId;
    explanation: string;
    verdict: string;
    indicators: Array<string>;
    timestamp: Timestamp;
    riskScore: bigint;
}
export type ScanId = string;
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    exportTxt(id: ScanId): Promise<string | null>;
    getCallerUserRole(): Promise<UserRole>;
    getChatbotResponse(message: string): Promise<string>;
    getReport(id: ScanId): Promise<ScanResult | null>;
    getScanHistory(): Promise<Array<ScanResult>>;
    isCallerAdmin(): Promise<boolean>;
    submitContact(name: string, email: string, message: string): Promise<boolean>;
    submitScan(scanType: string, content: string): Promise<ScanResult>;
}
