/** Shape every `<Component>.meta.ts` exports. Phase 4's manifest generator reads these. */
export interface ComponentMeta {
    name: string;
    description: string;
    /** Base UI import path this component wraps, or null for a plain element. */
    wraps: string | null;
    /** Sub-parts exported alongside the root (e.g. Root, Label, Control). */
    parts: string[];
    /** Prop name -> allowed values (variants/sizes) or a short type description. */
    props: Record<string, readonly string[] | string>;
    dataAttributes?: readonly string[];
    /** packages/ui/src/theme/ override points this component reads, if any. */
    componentTokens: readonly string[];
    examplesFile: string;
    usage: {
        do: readonly string[];
        dont: readonly string[];
    };
}
//# sourceMappingURL=meta-types.d.ts.map