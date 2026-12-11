"use client";
import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Card.module.css";
const CardRoot = React.forwardRef(function CardRoot({ render, radius = "xxl", orientation = "vertical", ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Card,
        "data-slot": "card",
        "data-radius": radius,
        "data-orientation": orientation,
    };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
/**
 * A full-bleed media slot for the first child of `Card.Root` — negative-
 * margins itself out to the card's own edges (undoing `Card.Root`'s padding)
 * and rounds only the corners it touches: the top two in a vertical card,
 * the left two in a horizontal one. A faint tint over the image keeps a
 * light image's edge visible against the card. Put an `Image`
 * (with a `src`) inside, sized through this slot — a fixed `height` in a
 * vertical card, a fixed `width` in a horizontal one (COMPOSITION.md §10).
 */
const CardMedia = React.forwardRef(function CardMedia({ render, ...otherProps }, forwardedRef) {
    const defaultProps = {
        className: styles.Media,
        "data-slot": "card-media",
    };
    return useRender({
        defaultTagName: "div",
        render,
        ref: forwardedRef,
        props: mergeProps(defaultProps, otherProps),
    });
});
function makeTextPart(displayName, tagName, className, slot) {
    const Part = React.forwardRef(function CardPart({ render, ...otherProps }, forwardedRef) {
        const defaultProps = { className, "data-slot": slot };
        return useRender({
            defaultTagName: tagName,
            render,
            ref: forwardedRef,
            props: mergeProps(defaultProps, otherProps),
        });
    });
    Part.displayName = displayName;
    return Part;
}
/** Groups a card's text — title, description, meta — with the tight gap
 * between them, as one child of `Card.Root`. */
const CardContent = makeTextPart("Card.Content", "div", styles.Content, "card-content");
/** The card's title — an `<h3>` by default (change the level through
 * `render`, e.g. `render={<h2 />}`), Body Large Medium (16/24). */
const CardTitle = makeTextPart("Card.Title", "h3", styles.Title, "card-title");
/** The card's main text — a `<p>`, Subhead (14/20), full-strength colour. */
const CardDescription = makeTextPart("Card.Description", "p", styles.Description, "card-description");
/** Secondary detail — a byline, a link, a date — a `<p>`, Subhead (14/20)
 * in the subtle grey. */
const CardMeta = makeTextPart("Card.Meta", "p", styles.Meta, "card-meta");
export const Card = {
    Root: CardRoot,
    Media: CardMedia,
    Content: CardContent,
    Title: CardTitle,
    Description: CardDescription,
    Meta: CardMeta,
};
