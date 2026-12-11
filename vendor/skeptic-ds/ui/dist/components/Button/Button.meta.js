export const meta = {
    name: "Button",
    description: "Starts an action. To go to another page, use LinkButton.",
    wraps: "@base-ui/react/button",
    category: "action",
    parts: ["Button"],
    props: {
        variant: ["default", "secondary", "outline", "ghost", "destructive"],
        size: ["sm", "md"],
        icon: "boolean (default false) — square, icon-only button",
        label: "string (required when icon is true)",
    },
    dataAttributes: ["data-slot=button", "data-variant", "data-size", "data-icon", "data-disabled"],
    componentTokens: [],
    examplesFile: "Button.examples.tsx",
    thumbnailExample: "Variants",
    defaultSpec: { part: "Button" },
    usage: {
        do: [
            "Use `type=\"submit\"` explicitly inside a Form — Base UI's Button doesn't default to it.",
            "Pass `focusableWhenDisabled` + `aria-labelledby` for a button that enters a loading state, so focus doesn't jump away.",
            "For a leading icon or a trailing disclosure chevron, pass an `Icon` as a child alongside the text (see `WithIcon`/`WithDisclosure` examples) — there's no separate prop for either.",
            "For an icon-only button, pass `icon` + `label` — `label` becomes the accessible name (icon mode defaults `variant` to `ghost` unless you override it).",
        ],
        dont: [
            "Don't use Button to go to another page, or render a link through it — use LinkButton, which looks the same but is a real link.",
            "Don't put visible text inside an `icon` Button — if the action needs a visible label, drop `icon` and use a regular Button.",
        ],
    },
};
