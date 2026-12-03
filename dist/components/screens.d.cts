import * as React from "react";
export type MfaMethod = "totp" | "passkey";
export interface MfaEnrolmentProps {
    /** Rendered QR code (e.g. an <img> or <svg>) for the TOTP URI; LAF does not generate QR codes. */
    qr: React.ReactNode;
    secret: string;
    recoveryCodes: string[];
    /** Resolve true when the code is valid. */
    onVerify: (code: string) => Promise<boolean>;
    /** Start WebAuthn registration; resolve when the authenticator succeeded. */
    onRegisterPasskey?: () => Promise<void>;
    onComplete: () => void;
    labels?: Partial<MfaLabels>;
}
interface MfaLabels {
    method: string;
    scan: string;
    verify: string;
    recovery: string;
    totp: string;
    passkey: string;
    next: string;
    back: string;
    finish: string;
    invalid: string;
    passkeyWaiting: string;
    passkeyFailed: string;
    stored: string;
    manualSecret: string;
    addedToApp: string;
    download: string;
    print: string;
    switchMethod: string;
    genericError: string;
}
export declare function MfaEnrolment({ qr, secret, recoveryCodes, onVerify, onRegisterPasskey, onComplete, labels }: MfaEnrolmentProps): React.JSX.Element;
export {};
