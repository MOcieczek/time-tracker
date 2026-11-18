export const meta = {
    name: "Dropzone",
    description: "A click-or-drag file upload target, plus `Dropzone.FileItem` for listing the files chosen through it. Base UI has no file-upload primitive, so this follows the plain-element `useRender` pattern used by Heading/Text/Icon. The file list is a simple row (icon, name, status) rather than Figma's full thumbnail-grid pattern — no current product need for grid-style previews.",
    wraps: null,
    parts: ["Dropzone", "Dropzone.FileItem"],
    props: {
        disabled: ["false", "true"],
        error: ["false", "true"],
    },
    dataAttributes: [
        "data-slot=dropzone",
        "data-slot=dropzone-root",
        "data-slot=dropzone-file-item",
        "data-active",
        "data-error",
        "data-disabled",
        "data-status",
    ],
    componentTokens: [
        "--sk-color-border-placeholder",
        "--sk-color-border-placeholder-hover",
        "--sk-typography-body-lg",
    ],
    examplesFile: "Dropzone.examples.tsx",
    usage: {
        do: [
            "Pass `onFilesSelected` to handle both a drop and the native file picker (clicking/pressing Enter on the target opens it).",
            "Render the chosen files as a list of `Dropzone.FileItem`s below the `Dropzone`, keyed by a stable file id.",
        ],
        dont: [
            "Don't rely on the drop target alone for validation feedback — set `error`/`errorMessage` once you've checked the file(s).",
            "Don't reach for `Dropzone.FileItem` for a general file/attachment row outside an upload flow — it's shaped for this component's states (uploading/uploaded/error) specifically.",
        ],
    },
};
