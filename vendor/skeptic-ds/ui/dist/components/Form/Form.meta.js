export const meta = {
    name: "Form",
    description: "A native <form> with consolidated error handling, built on Base UI's Form primitive. Pass server-side errors via the errors prop, keyed by each Field.Root's name.",
    wraps: "@base-ui/react/form",
    parts: ["Form"],
    props: {},
    dataAttributes: ["data-slot=form"],
    componentTokens: [],
    examplesFile: "Form.examples.tsx",
    usage: {
        do: ["Wrap Field.Root instances inside Form so field-level errors surface automatically."],
        dont: ["Don't manually wire onSubmit error state per field — use the errors prop on Form instead."],
    },
};
