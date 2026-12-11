import styles from "./Button.module.css";
/** Splits the shared look off a button's props, as the attributes that apply it. */
export function splitButtonProps({ icon = false, label, variant = icon ? "ghost" : "default", size = "md", ...rest }) {
    const appearance = {
        className: styles.Button,
        "data-slot": "button",
        "data-variant": variant,
        "data-size": size,
        ...(icon ? { "data-icon": "", "aria-label": label } : null),
    };
    return [appearance, rest];
}
