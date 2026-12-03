import * as React from "react";
/** Delivery states of an outbound job, as the storage service reports them (`OutboundJob.status`). */
export type QueueJobStatus = "PENDING" | "DELIVERED" | "TRANSIENT_FAILURE" | "PERMANENT_FAILURE";
/** Badge for an outbound queue job status; unknown values render as "Unknown" instead of throwing. */
export declare function QueueStatusBadge({ status, className }: {
    status: QueueJobStatus | (string & {});
    className?: string;
}): React.JSX.Element;
export interface QuotaBarProps {
    usedBytes: number;
    /** 0 (or omitted) means no quota. */
    quotaBytes?: number;
    /** Accessible name of the meter. */
    label?: string;
    warnAt?: number;
    dangerAt?: number;
    className?: string;
}
/** Mailbox storage meter with "x of y (z%)" text; the colour shifts at `warnAt`/`dangerAt` percent. */
export declare function QuotaBar({ usedBytes, quotaBytes, label, warnAt, dangerAt, className }: QuotaBarProps): React.JSX.Element;
export type ServiceHealth = "up" | "degraded" | "down" | "unknown";
export interface ServiceTileProps {
    name: string;
    status: ServiceHealth;
    /** Secondary line, e.g. listener ports or a version. */
    detail?: React.ReactNode;
    onSelect?: () => void;
    className?: string;
}
/** One daemon in a health overview: name, status dot with text (never colour alone) and a detail line. */
export declare function ServiceTile({ name, status, detail, onSelect, className }: ServiceTileProps): React.JSX.Element;
export interface HealthGridProps {
    services: (ServiceTileProps & {
        id: string;
    })[];
    label?: string;
    className?: string;
}
/** Responsive grid of `ServiceTile`s. */
export declare function HealthGrid({ services, label, className }: HealthGridProps): React.JSX.Element;
export type DnsRecordState = "verified" | "missing" | "mismatch" | "optional" | "unknown";
export interface DnsRecord {
    id: string;
    type: "MX" | "TXT" | "CNAME" | "A" | "AAAA" | "SRV" | "TLSA" | (string & {});
    host: string;
    value: string;
    /** What the record is for: "SPF", "DKIM", "DMARC", "MTA-STS" … */
    purpose: string;
    state?: DnsRecordState;
}
export interface DnsRecordTableProps {
    records: DnsRecord[];
    label?: string;
    className?: string;
}
/** Records a domain must publish, each value with a copy button and a verification badge. */
export declare function DnsRecordTable({ records, label, className }: DnsRecordTableProps): React.JSX.Element;
export interface TraceHop {
    id: string;
    time: Date | string | number;
    label: React.ReactNode;
    detail?: React.ReactNode;
    tone?: "ok" | "warn" | "danger" | "neutral" | "primary";
    /** Milliseconds since the first hop; shown as "+120 ms". */
    elapsedMs?: number;
}
export interface TraceTimelineProps {
    hops: TraceHop[];
    label?: string;
    className?: string;
}
/** Ordered hop list of one message or request (SMTP accept → queue → relay → delivered). */
export declare function TraceTimeline({ hops, label, className }: TraceTimelineProps): React.JSX.Element;
