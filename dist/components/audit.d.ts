import * as React from "react";
export type Severity = "ok" | "warn" | "danger" | "neutral";
export interface AuditEvent {
    id: string;
    time: string;
    /** Group heading, e.g. "Today". Events with the same day are grouped. */
    day: string;
    severity: Severity;
    icon: React.ReactNode;
    actor: string;
    action: string;
    target?: string;
    result?: string;
    details?: Record<string, string>;
}
export declare function AuditLog({ events }: {
    events: AuditEvent[];
}): React.JSX.Element;
