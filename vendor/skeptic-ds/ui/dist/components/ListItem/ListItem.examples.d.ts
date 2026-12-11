/** At rest the row is text-only — hover it (or tab to an action inside it)
 * to reveal the actions. */
export declare function Default(): import("react").JSX.Element;
/** The same row with its hover state forced on, for a docs screenshot that
 * can't itself hover the mouse. */
export declare function Hover(): import("react").JSX.Element;
/** More than one small grey fact on the same line — ListItem.Details joins
 * them with a muted middle dot automatically. */
export declare function MultipleDetails(): import("react").JSX.Element;
/** The same multi-fact details line, rendered above the title instead of
 * below it — just ListItem.Subtitle before ListItem.Title inside
 * ListItem.Content, no other change. */
export declare function DetailsAboveTitle(): import("react").JSX.Element;
/** Persistent trailing content — here, two reference thumbnails — that stays
 * visible at rest, unlike the hover-only ListItem.Actions. No leading
 * Thumbnail on this row; that part is always optional. */
export declare function TrailingContent(): import("react").JSX.Element;
/** Rows stack directly against each other with no gap — a row's own block
 * padding is the only vertical rhythm (COMPOSITION.md §6). */
export declare function StackedRows(): import("react").JSX.Element;
//# sourceMappingURL=ListItem.examples.d.ts.map