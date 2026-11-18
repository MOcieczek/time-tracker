import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Dropzone } from "./Dropzone.js";
export function Default() {
    return (_jsx(Dropzone, { label: "Upload your files", description: "Max. File Size: 25 MB", onFilesSelected: () => { } }));
}
export function ErrorState() {
    return (_jsx(Dropzone, { label: "Upload your files", error: true, errorMessage: "File type is not valid", onFilesSelected: () => { } }));
}
export function Disabled() {
    return (_jsx(Dropzone, { label: "Upload your files", description: "Max. File Size: 25 MB", disabled: true, onFilesSelected: () => { } }));
}
export function FileList() {
    return (_jsxs(_Fragment, { children: [_jsx(Dropzone.FileItem, { name: "photo_2022-04-20 19-30-49.jpg", status: "uploaded", onRemove: () => { } }), _jsx(Dropzone.FileItem, { name: "quarterly-report.pdf", status: "uploading", progress: 48 }), _jsx(Dropzone.FileItem, { name: "bad-file.exe", status: "error", errorMessage: "File type is not valid" })] }));
}
