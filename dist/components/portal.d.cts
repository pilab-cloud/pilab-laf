import * as React from "react";
import { portalEn } from "../messages/portal.en.cjs";
import { type NotificationCenterProps } from "./admin.cjs";
import { type Command } from "./advanced.cjs";
import { type BreadcrumbItemProps } from "./display.cjs";
import { type AppFooterProps, type AppFrameProps, type ThemeToggleProps } from "./app-frame.cjs";
import { type AppFrameLabels } from "./frame-context.cjs";
import { type NavEntry, type NavItem } from "./nav-tree.cjs";
export type PortalLabels = (typeof portalEn)["layout"];
export type PortalHomeLabels = (typeof portalEn)["home"];
export type PortalParams = Record<string, string>;
type Resolvable<T> = T | ((params: PortalParams) => T);
export interface PortalTab {
    /** Absolute path; prefix-matched, so `/users/:id/audit/page-2` still lights up `/users/:id/audit`. */
    path: string;
    title: string;
    badge?: React.ReactNode;
    disabled?: boolean;
}
export interface PortalRoute {
    /** Absolute path. `:name` matches one segment (`/users/:id`), a trailing `*` matches the rest. */
    path: string;
    /** Page title, nav label and breadcrumb; may depend on route params (`/users/:id` → the user's name). */
    title: Resolvable<string>;
    icon?: React.ReactNode;
    /** `PageHeader` subtitle. */
    description?: Resolvable<string | undefined>;
    /** Sidebar heading this top-level route is grouped under. */
    section?: string;
    /** Keep it out of the sidebar (detail pages); the nearest visible ancestor stays highlighted. */
    hidden?: boolean;
    badge?: React.ReactNode;
    disabled?: boolean;
    /** Nested routes: an expandable nav group and the parents in the breadcrumb. Give the group an overview child to keep its own page reachable. */
    children?: PortalRoute[];
    /** Tabs in the page header; the tab paths belong to this route. */
    tabs?: PortalTab[];
    /** Badges next to the page title / actions at the end of the header. */
    badges?: Resolvable<React.ReactNode>;
    actions?: Resolvable<React.ReactNode>;
    /** `false` renders no `PageHeader` and breadcrumb (the page brings its own, e.g. `PortalHome`). */
    header?: boolean;
}
export interface PortalMatch {
    /** Root → leaf routes that contain the path. */
    chain: PortalRoute[];
    route: PortalRoute | undefined;
    tab: PortalTab | undefined;
    params: PortalParams;
}
/** Finds the route (and tab) a pathname belongs to: an exact match wins, else the most specific prefix. The root path only matches exactly. */
export declare function resolvePortalRoute(routes: PortalRoute[], path: string): PortalMatch;
/** Links rendered by the layout; spread everything onto your router's `<Link to={to}>`. */
export type PortalLinkProps = React.HTMLAttributes<HTMLElement> & {
    to: string;
    href: string;
    className?: string;
    children?: React.ReactNode;
    "aria-current"?: "page";
};
export type PortalLinkRenderer = (props: PortalLinkProps) => React.ReactElement;
/** Breadcrumb trail of a match: `home` › parents › current page (› tab). Empty on the home route. */
export declare function portalBreadcrumbs(routes: PortalRoute[], path: string, opts: {
    homeLabel: string;
    homePath?: string;
    link?: (to: string) => Omit<BreadcrumbItemProps, "label">;
}): BreadcrumbItemProps[];
/** Sidebar model of a route tree: sections become headings, `current` follows the matched route. */
export declare function portalNavEntries(routes: PortalRoute[], path: string, opts?: {
    link?: (route: PortalRoute) => Pick<NavItem, "href" | "onSelect" | "render">;
}): NavEntry[];
export interface PortalApp {
    id: string;
    name: string;
    description?: string;
    icon?: React.ReactNode;
    href?: string;
    /** Opens in a new tab. */
    external?: boolean;
    badge?: React.ReactNode;
    /** Initial favourite state for `PortalHome` when `favourites` is not controlled. */
    favourite?: boolean;
    /** When the user last opened it (`PortalHome` › Recent apps). */
    lastOpened?: Date | string | number;
    onSelect?: (app: PortalApp) => void;
}
export interface AppSwitcherProps {
    apps: PortalApp[];
    /** Id of the app the user is in now; marked with `aria-current`. */
    current?: string;
    onSelect?: (app: PortalApp) => void;
    /** Footer link to the launchpad. */
    allApps?: {
        href?: string;
        onClick?: (e: React.MouseEvent<HTMLElement>) => void;
    };
    labels?: Partial<PortalLabels>;
}
/** Masthead grid menu of the portal's apps. */
export declare function AppSwitcher({ apps, current, onSelect, allApps, labels }: AppSwitcherProps): React.JSX.Element;
export interface PortalUser {
    name: string;
    email?: string;
    tenant?: string;
    avatarSrc?: string;
    items?: {
        id: string;
        label: string;
        icon?: React.ReactNode;
        onSelect: () => void;
    }[];
    onSignOut?: () => void;
}
export interface PortalSearch {
    /** Extra commands next to the automatic page and app commands. */
    commands?: Command[];
    /** Async source (people, documents …), merged into the palette results. */
    onSearch?: (query: string) => Promise<Command[]>;
    recent?: Command[];
    placeholder?: string;
}
export interface PortalPageContext {
    route: PortalRoute | undefined;
    tab: PortalTab | undefined;
    params: PortalParams;
    breadcrumbs: BreadcrumbItemProps[];
    title: string;
}
export interface PortalLayoutProps extends Pick<AppFrameProps, "persistKey" | "sidebarCollapse" | "drawer" | "drawerPlacement" | "className"> {
    brand: {
        logo?: React.ReactNode;
        title: React.ReactNode;
        subtitle?: React.ReactNode;
    };
    routes: PortalRoute[];
    /** Current pathname (`useLocation().pathname`). */
    path: string;
    /** Called for plain left-clicks on links instead of a full page load. Omit to let `href`s navigate normally. */
    onNavigate?: (path: string) => void;
    /** Router `<Link>` escape hatch for nav items, breadcrumbs, tabs and the brand. */
    render?: PortalLinkRenderer;
    /** `path` → `href` (base paths, hash routers …). Default: identity. */
    hrefFor?: (path: string) => string;
    /** Route of the brand link and the first breadcrumb. Default `/`. */
    homePath?: string;
    /** Apps of the switcher (and of the palette). */
    apps?: PortalApp[];
    currentApp?: string;
    onAppSelect?: (app: PortalApp) => void;
    allAppsPath?: string;
    /** `false` removes the search trigger and palette. */
    search?: false | PortalSearch;
    notifications?: NotificationCenterProps;
    user?: PortalUser;
    /** `false` hides the toggle. */
    theme?: false | ThemeToggleProps;
    /** Extra masthead actions before the built-ins. */
    mastheadActions?: React.ReactNode;
    sidebarHeader?: React.ReactNode;
    sidebarFooter?: React.ReactNode;
    /** `AppFooter` props or your own element. */
    footer?: AppFooterProps | React.ReactElement;
    /** Replaces the route-derived `PageHeader`; `false` removes it. */
    pageHeader?: false | React.ReactNode | ((ctx: PortalPageContext) => React.ReactNode);
    /** Page header actions; the route's own `actions` win. */
    pageActions?: React.ReactNode;
    labels?: Partial<PortalLabels>;
    frameLabels?: Partial<AppFrameLabels>;
    children?: React.ReactNode;
}
/**
 * Multi-app portal shell on top of `AppFrame`: masthead (brand, global search palette, app switcher, notifications,
 * theme, user menu), a sidebar built from `routes`, and a `PageHeader` whose breadcrumb, title and tabs follow the
 * current `path`. Router-agnostic: pass `path`, `onNavigate` and optionally `render` for your `<Link>`.
 */
export declare function PortalLayout({ brand, routes, path, onNavigate, render, hrefFor, homePath, apps, currentApp, onAppSelect, allAppsPath, search, notifications, user, theme, mastheadActions, sidebarHeader, sidebarFooter, footer, pageHeader, pageActions, labels, frameLabels, persistKey, sidebarCollapse, drawer, drawerPlacement, className, children, }: PortalLayoutProps): React.JSX.Element;
export interface PortalAnnouncement {
    id: string;
    title: string;
    body?: React.ReactNode;
    date?: Date | string | number;
    tone?: "info" | "ok" | "warn" | "danger";
    href?: string;
    onClick?: (e: React.MouseEvent<HTMLElement>) => void;
}
export interface PortalQuickAction {
    id: string;
    label: string;
    description?: string;
    icon?: React.ReactNode;
    href?: string;
    onSelect?: () => void;
}
export interface PortalHomeProps {
    /** Greets by name; `title` overrides the greeting. */
    user?: {
        name: string;
    };
    title?: React.ReactNode;
    subtitle?: React.ReactNode;
    apps: PortalApp[];
    /** Favourite app ids (controlled); uncontrolled starts from the apps' `favourite` flags. */
    favourites?: string[];
    onFavouritesChange?: (ids: string[]) => void;
    /** Called when an app card is opened (e.g. to record "recent"). */
    onAppOpen?: (app: PortalApp) => void;
    /** Recent apps in display order; default: apps with `lastOpened`, newest first. */
    recent?: PortalApp[];
    announcements?: PortalAnnouncement[];
    onDismissAnnouncement?: (id: string) => void;
    quickActions?: PortalQuickAction[];
    labels?: Partial<PortalHomeLabels>;
    className?: string;
}
/** Launchpad: favourite and recent apps, announcements and quick actions. */
export declare function PortalHome({ user, title, subtitle, apps, favourites, onFavouritesChange, onAppOpen, recent, announcements, onDismissAnnouncement, quickActions, labels, className }: PortalHomeProps): React.JSX.Element;
export {};
