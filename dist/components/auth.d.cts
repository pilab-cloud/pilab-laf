import * as React from "react";
export declare function BrandHeader({ icon, logoSrc, name, title, subtitle, className, }: {
    /** Gradient brand tile content (used when no `logoSrc`). */
    icon?: React.ReactNode;
    logoSrc?: string;
    name?: string;
    title?: React.ReactNode;
    subtitle?: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export declare function SocialDivider({ children }: {
    children: React.ReactNode;
}): React.JSX.Element;
export declare function SocialButtons({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export declare function SocialButton({ icon, className, children, ...props }: React.ComponentProps<"a"> & {
    icon?: React.ReactNode;
}): React.JSX.Element;
export declare function AccountList({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export declare function AccountItem({ name, email, avatarSrc, className, ...props }: Omit<React.ComponentProps<"button">, "children"> & {
    name: string;
    email: string;
    avatarSrc?: string;
}): React.JSX.Element;
export declare function ClientInfo({ name, description, logoSrc, className, }: {
    name: string;
    description?: string;
    logoSrc?: string;
    className?: string;
}): React.JSX.Element;
export declare function ScopeList({ scopes, icon, className, }: {
    scopes: {
        id: string;
        description: React.ReactNode;
    }[];
    /** Leading icon; should carry the `scope-icon` class (defaults to a check). */
    icon?: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export declare function OtpInput({ length, value, defaultValue, onChange, onComplete, className, ...props }: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange" | "type" | "maxLength"> & {
    length?: number;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    onComplete?: (value: string) => void;
}): React.JSX.Element;
export declare function CodeInput({ className, ...props }: React.ComponentProps<"input">): React.JSX.Element;
export declare function CodeDisplay({ code, copyLabel: copyLabelProp, copiedLabel: copiedLabelProp, className, }: {
    code: string;
    copyLabel?: string;
    copiedLabel?: string;
    className?: string;
}): React.JSX.Element;
export interface DeviceStepsProps {
    steps: React.ReactNode[];
    /** Zero-based index of the current step; earlier steps render as done. */
    current: number;
    className?: string;
}
export declare function DeviceSteps({ steps, current, className }: DeviceStepsProps): React.JSX.Element;
export declare function InfoBox({ title, items, className, }: {
    title: React.ReactNode;
    items: React.ReactNode[];
    className?: string;
}): React.JSX.Element;
export declare function LanguageSwitcher({ languages, current, className, label, }: {
    languages: {
        code: string;
        label: string;
        href: string;
    }[];
    current: string;
    className?: string;
    label?: string;
}): React.JSX.Element;
export declare function AuthFooter({ icon, className, children, }: {
    icon?: React.ReactNode;
    className?: string;
    children: React.ReactNode;
}): React.JSX.Element;
