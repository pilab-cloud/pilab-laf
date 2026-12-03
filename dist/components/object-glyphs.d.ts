import * as React from "react";
/** Stroke-based 24×24 glyphs matching the lucide set (currentColor, round caps), drawn for infrastructure objects. */
export type ObjectGlyph = React.ComponentType<React.SVGProps<SVGSVGElement>>;
/** Builds a glyph component from static SVG children. */
export declare function glyph(name: string, children: React.ReactNode): ObjectGlyph;
/** Virtual machine: a screen with a cube inside. */
export declare const VmGlyph: ObjectGlyph;
/** VM template: the VM glyph with a dashed screen. */
export declare const TemplateGlyph: ObjectGlyph;
/** One physical server: a single tower/rack unit with drive bays and a status LED. */
export declare const ServerGlyph: ObjectGlyph;
/** Cluster: several servers side by side. */
export declare const ClusterGlyph: ObjectGlyph;
/** Data center: a headquarters building with server racks inside. */
export declare const DatacenterGlyph: ObjectGlyph;
