import { mergeProps } from "@base-ui/react/merge-props";
/**
 * Merges a part's own props under the consumer's, for components that wrap a
 * Base UI part. Same as `mergeProps`, except that `className` may also be a
 * function of the part's state — Base UI accepts one, but `mergeProps` only
 * knows how to join strings.
 */
export function withDefaults(defaults, props) {
    const { className } = props;
    const merged = mergeProps(defaults, { ...props, className: undefined });
    merged.className =
        typeof className === "function"
            ? (state) => joinClassNames(className(state), defaults.className)
            : joinClassNames(className, defaults.className);
    return merged;
}
function joinClassNames(...classNames) {
    return classNames.filter(Boolean).join(" ");
}
