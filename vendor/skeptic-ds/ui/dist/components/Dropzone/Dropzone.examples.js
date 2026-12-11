import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Dropzone } from "./Dropzone.js";
export function Default() {
    return (_jsx(Dropzone, { label: "Dropzone label", description: "Dropzone description", onFilesSelected: () => { } }));
}
export function ErrorState() {
    return (_jsx(Dropzone, { label: "Dropzone label", error: true, errorMessage: "Error message", onFilesSelected: () => { } }));
}
export function Disabled() {
    return (_jsx(Dropzone, { label: "Dropzone label", description: "Dropzone description", disabled: true, onFilesSelected: () => { } }));
}
export function FileList() {
    return (_jsxs(_Fragment, { children: [_jsx(Dropzone.FileItem, { name: "File name.jpg", status: "uploaded", onRemove: () => { } }), _jsx(Dropzone.FileItem, { name: "File name.pdf", status: "uploading", progress: 48 }), _jsx(Dropzone.FileItem, { name: "File name.exe", status: "error", errorMessage: "Error message" })] }));
}
