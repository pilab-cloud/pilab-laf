import * as React from "react";
import { type BreadcrumbItemProps } from "./display.cjs";
import { useAppFrame, type AppFrameLabels } from "./frame-context.cjs";
import { StatusDot } from "./primitives.cjs";
export { useAppFrame };
export type { AppFrameContextValue, AppFrameLabels } from "./frame-context.cjs";
export type DrawerPlacement = "start" | "end" | "bottom" | "left" | "right";
export interface AppFrameProps {
    /** `Masthead` (or any element rendering a `<header>`); sticky at the top. */
    masthead?: React.ReactNode;
    /** `Sidebar`/`NavTree`; collapsible, an overlay below 860px. */
    sidebar?: React.ReactNode;
    /** Rendered above `<main>`, e.g. a `Breadcrumb`. */
    breadcrumb?: React.ReactNode;
    /** Rendered at the top of `<main>`, e.g. a `PageHeader`. */
    pageHeader?: React.ReactNode;
    /** `AppFooter`; stays at the bottom even with short content. */
    footer?: React.ReactNode;
    /** An inline `DrawerPanel` next to (or under) the content. */
    drawer?: React.ReactNode;
    /** Defaults to the `placement` of the `drawer` element, else `end`. */
    drawerPlacement?: DrawerPlacement;
    /** Controlled desktop sidebar state; omit for uncontrolled. The mobile overlay is always internal. */
    sidebarOpen?: boolean;
    defaultSidebarOpen?: boolean;
    onSidebarOpenChange?: (open: boolean) => void;
    /** What "collapsed" means on desktop: slide away (`hide`) or shrink to an icon rail. */
    sidebarCollapse?: "hide" | "rail";
    /** localStorage key remembering the desktop sidebar state. Read on first render, never at import. */
    persistKey?: string;
    /** Id of `<main>`; the skip link points at it. */
    mainId?: string;
    labels?: Partial<AppFrameLabels>;
    className?: string;
    children?: React.ReactNode;
}
export declare function AppFrame({ masthead, sidebar, breadcrumb, pageHeader, footer, drawer, drawerPlacement, sidebarOpen, defaultSidebarOpen, onSidebarOpenChange, sidebarCollapse, persistKey, mainId: mainIdProp, labels, className, children, }: AppFrameProps): React.JSX.Element;
export declare function Masthead({ className, ...props }: React.ComponentProps<"header">): React.JSX.Element;
/** Hamburger wired to the surrounding `AppFrame`; pass `onClick` to use it standalone. */
export declare function MastheadToggle({ className, onClick, labels, ...props }: React.ComponentProps<"button"> & {
    labels?: Partial<AppFrameLabels>;
}): React.JSX.Element;
export interface MastheadBrandProps {
    logo?: React.ReactNode;
    title?: React.ReactNode;
    subtitle?: React.ReactNode;
    href?: string;
    onClick?: (e: React.MouseEvent<HTMLElement>) => void;
    /** Router-link escape hatch: spread `props` onto your `<Link>`. */
    render?: (props: {
        className: string;
        children: React.ReactNode;
        href?: string;
        onClick?: (e: React.MouseEvent<HTMLElement>) => void;
    }) => React.ReactElement;
    className?: string;
}
export declare function MastheadBrand({ logo, title, subtitle, href, onClick, render, className }: MastheadBrandProps): React.JSX.Element;
/** Flexible middle of the masthead (search, host indicator …). */
export declare function MastheadContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
/** End-aligned utilities: `ThemeToggle`, `NotificationCenter`, `UserMenu` … */
export declare function MastheadActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export type ThemeMode = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";
export interface ThemeToggleProps {
    /** Controlled mode. */
    value?: ThemeMode;
    defaultValue?: ThemeMode;
    onChange?: (mode: ThemeMode) => void;
    /** Called with the effective theme whenever mode or the OS preference changes. */
    onResolvedChange?: (resolved: ResolvedTheme) => void;
    /** localStorage key remembering the choice (uncontrolled). Read on first render. */
    persistKey?: string;
    /**
     * `true` (default) sets `data-theme="light|dark"` on `<html>` after mount; a function takes over applying
     * the theme; `false` leaves the document alone. LAF itself ships the dark palette only, so light tokens come from the app.
     */
    apply?: boolean | ((resolved: ResolvedTheme) => void);
    variant?: "menu" | "segmented";
    labels?: Partial<AppFrameLabels>;
    className?: string;
}
export declare function ThemeToggle({ value, defaultValue, onChange, onResolvedChange, persistKey, apply, variant, labels, className }: ThemeToggleProps): React.JSX.Element;
export interface FooterLink {
    label: string;
    href?: string;
    onClick?: (e: React.MouseEvent<HTMLElement>) => void;
    /** Opens in a new tab with an icon and a screen-reader hint. */
    external?: boolean;
}
export interface FooterLinkGroup {
    title: string;
    links: FooterLink[];
}
export interface AppFooterBuild {
    commit?: string;
    date?: string;
    env?: string;
}
export interface AppFooterProps {
    start?: React.ReactNode;
    center?: React.ReactNode;
    end?: React.ReactNode;
    copyright?: React.ReactNode;
    version?: string;
    build?: string | AppFooterBuild;
    /** Inline link row (default/compact variants). */
    links?: FooterLink[];
    /** Titled link columns (`columns` variant). */
    linkGroups?: FooterLinkGroup[];
    status?: {
        label: string;
        tone?: React.ComponentProps<typeof StatusDot>["tone"];
        pulse?: boolean;
    };
    variant?: "default" | "compact" | "columns";
    labels?: Partial<AppFrameLabels>;
    className?: string;
}
export declare function AppFooter({ start, center, end, copyright, version, build, links, linkGroups, status, variant, labels, className }: AppFooterProps): React.JSX.Element;
export interface PageHeaderProps {
    /** Breadcrumb items, or a ready-made node. */
    breadcrumb?: BreadcrumbItemProps[] | React.ReactNode;
    icon?: React.ReactNode;
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    /** Labels/badges next to the title. */
    badges?: React.ReactNode;
    actions?: React.ReactNode;
    help?: {
        href?: string;
        onClick?: (e: React.MouseEvent<HTMLElement>) => void;
        label?: string;
    };
    headingLevel?: 1 | 2 | 3;
    labels?: Partial<AppFrameLabels>;
    className?: string;
}
export declare function PageHeader({ breadcrumb, icon, title, subtitle, badges, actions, help, headingLevel, labels, className }: PageHeaderProps): React.JSX.Element;
declare const sectionPad: {
    readonly none: "";
    readonly sm: "px-4 py-2";
    readonly md: "px-6 py-4 max-[859px]:px-4";
    readonly lg: "px-8 py-8 max-[859px]:px-4 max-[859px]:py-6";
};
export interface PageSectionProps extends React.ComponentProps<"section"> {
    padding?: keyof typeof sectionPad;
    /** Translucent surface with a border, for toolbars and grouped content. */
    filled?: boolean;
    /** Sticks to the edge of the scrolling `main`. */
    sticky?: "top" | "bottom";
}
/** A `<section>`; give it an `aria-label` to expose it as a region landmark. */
export declare function PageSection({ padding, filled, sticky, className, ...props }: PageSectionProps): React.JSX.Element;
