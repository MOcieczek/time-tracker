/**
 * One node of a `defaultSpec` composition tree. `part` matches an entry in
 * this component's own `parts` (dot notation, e.g. "Select.Trigger") or, for
 * a required child drawn from another component, that component's own part
 * name (e.g. "Checkbox" inside CheckboxGroup's defaultSpec). Only the parts
 * a canonical default instance actually uses belong here — a declared-but-
 * unused part (e.g. Select.GroupLabel) is left out, same as `usage` only
 * documents the paths that matter.
 */
export interface DefaultSpecNode {
    part: string;
    /** How many sibling instances the default shows, when more than one (e.g. a couple of Select.Item). Omit for exactly one. */
    count?: number;
    children?: DefaultSpecNode[];
}
/** Shape every `<Component>.meta.ts` exports. */
export interface ComponentMeta {
    name: string;
    description: string;
    /** Base UI import path this component wraps, or null for a plain element. */
    wraps: string | null;
    /** Single coarse grouping for a component palette/panel. */
    category?: "action" | "input" | "layout" | "display" | "overlay" | "navigation" | "utility";
    /** Sub-parts exported alongside the root (e.g. Root, Label, Control). */
    parts: string[];
    /** Prop name -> allowed values (variants/sizes) or a short type description. */
    props: Record<string, readonly string[] | string>;
    dataAttributes?: readonly string[];
    /** Notable tokens this component reads, if any. */
    componentTokens: readonly string[];
    examplesFile: string;
    /** Name of the exported example (from examplesFile) that best shows this component's default look in a thumbnail/panel tile. */
    thumbnailExample?: string;
    /**
     * The minimal valid composition tree for "a default instance" of this
     * component — what a design tool should drop when a user places it,
     * without having to run example code to work it out. Omit for a
     * component with no single obvious default composition.
     */
    defaultSpec?: DefaultSpecNode;
    usage: {
        do: readonly string[];
        dont: readonly string[];
    };
}
//# sourceMappingURL=meta-types.d.ts.map