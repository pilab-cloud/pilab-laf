import * as React from "react";
export { Alert, type AlertProps, type AlertTone } from "./alerts.cjs";
declare const badgeClass: {
    readonly neutral: "";
    readonly ok: "badge-ok";
    readonly warn: "badge-warn";
    readonly danger: "badge-danger";
    readonly primary: "badge-primary";
};
export declare function Badge({ tone, plain, className, children, }: {
    tone?: keyof typeof badgeClass;
    plain?: boolean;
    className?: string;
    children: React.ReactNode;
}): React.JSX.Element;
export declare function Avatar({ name, src, size, className, }: {
    name: string;
    src?: string;
    size?: "sm" | "md" | "lg";
    className?: string;
}): React.JSX.Element;
export { Card, type CardProps } from "./card.cjs";
export declare function Panel({ title, actions, children, className, bodyClassName, headingLevel, }: {
    /** Heading level of the title; pick the one that follows the page's outline. */
    headingLevel?: 2 | 3 | 4;
    title?: React.ReactNode;
    actions?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
    bodyClassName?: string;
}): React.JSX.Element;
export declare function Stat({ label, value, delta, down, }: {
    label: string;
    value: React.ReactNode;
    delta?: string;
    down?: boolean;
}): React.JSX.Element;
export declare function StatGrid({ children }: {
    children: React.ReactNode;
}): React.JSX.Element;
export declare function EmptyState({ icon, title, description, action, }: {
    icon?: React.ReactNode;
    title: string;
    description?: string;
    action?: React.ReactNode;
}): React.JSX.Element;
/** Single-line text that shows its full content in a tooltip while it is actually truncated. */
export declare function TruncatedText({ children, text, className }: {
    children?: React.ReactNode;
    text?: string;
    className?: string;
}): React.JSX.Element;
export interface BreadcrumbItemProps {
    label: string;
    href?: string;
    onClick?: (e: React.MouseEvent<HTMLElement>) => void;
    icon?: React.ReactNode;
    /** Router-link escape hatch: return your `<Link>`; spread `props` onto it. */
    render?: (props: {
        className: string;
        children: React.ReactNode;
        href?: string;
        onClick?: (e: React.MouseEvent<HTMLElement>) => void;
        "aria-current"?: "page";
    }) => React.ReactElement;
    /** Overrides the default "last item is the current page". */
    current?: boolean;
}
export declare function Breadcrumb({ items, maxItems, label, separator, }: {
    items: BreadcrumbItemProps[];
    maxItems?: number;
    label?: string;
    /** Replaces the default "/" between items; decorative. */
    separator?: React.ReactNode;
}): React.JSX.Element;
export declare function PageHead({ title, description, actions, breadcrumb, }: {
    title: string;
    description?: string;
    actions?: React.ReactNode;
    breadcrumb?: React.ReactNode;
}): React.JSX.Element;
