import * as React from "react";
export declare function Default(): React.JSX.Element;
export declare function Radii(): React.JSX.Element;
/** A large lead image, title, description, meta, then a footer action row
 * — an article/feed card, distinct from the small-icon-tile `Default` card
 * above. `Card.Media` bleeds the image to the card's own edges and rounds
 * only its top corners; everything else is the same `Card.Root` children
 * recipe as `Default`. */
export declare function Media(): React.JSX.Element;
/** The same media card with a row of tags under the description — the
 * "additional items" slot is just more `Card.Root` children, same as the
 * footer actions above. */
export declare function MediaWithTags(): React.JSX.Element;
/** `orientation="horizontal"`: the image runs down the card's left edge
 * (a `width` on `Card.Media`), with the text beside it — a link
 * preview or a compact list-style card. */
export declare function Horizontal(): React.JSX.Element;
/** The same with a `Thumbnail` in place of the image. */
export declare function HorizontalWithThumbnail(): React.JSX.Element;
/** Tags and actions go in a `Stack` with the text, so that they stay beside the image. */
export declare function HorizontalWithActions(): React.JSX.Element;
//# sourceMappingURL=Card.examples.d.ts.map