type ClassName<State> = string | ((state: State) => string | undefined) | undefined;
/**
 * Merges a part's own props under the consumer's, for components that wrap a
 * Base UI part. Same as `mergeProps`, except that `className` may also be a
 * function of the part's state — Base UI accepts one, but `mergeProps` only
 * knows how to join strings.
 */
export declare function withDefaults<Props extends {
    className?: ClassName<any>;
}>(defaults: {
    className: string | undefined;
} & Record<string, unknown>, props: Props): Props;
export {};
//# sourceMappingURL=withDefaults.d.ts.map