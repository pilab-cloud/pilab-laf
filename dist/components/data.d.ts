import * as React from "react";
export declare function Table({ className, children, ...props }: React.ComponentProps<"table">): React.JSX.Element;
export declare function UserCell({ name, email }: {
    name: string;
    email?: string;
}): React.JSX.Element;
export interface PaginationProps {
    page: number;
    pageCount: number;
    total?: number;
    pageSize?: number;
    onPageChange: (page: number) => void;
}
export declare function Pagination({ page, pageCount, total, pageSize, onPageChange }: PaginationProps): React.JSX.Element;
export declare function AdminShell({ sidebar, topbar, children, }: {
    sidebar: React.ReactNode;
    topbar?: React.ReactNode;
    children: React.ReactNode;
}): React.JSX.Element;
export declare function NavGroup({ label }: {
    label: string;
}): React.JSX.Element;
export declare function NavLink({ icon, current, badge, className, children, ...props }: React.ComponentProps<"a"> & {
    icon?: React.ReactNode;
    current?: boolean;
    badge?: React.ReactNode;
}): React.JSX.Element;
