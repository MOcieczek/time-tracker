import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
export interface DropzoneProps extends Omit<useRender.ComponentProps<"div">, "onDrop" | "children"> {
    /** Caption shown above the drop target. */
    label?: React.ReactNode;
    /** Primary instruction inside the drop target. @default "Drag and drop or browse to choose a file" */
    hint?: React.ReactNode;
    /** Secondary instruction inside the drop target (e.g. a size limit). */
    description?: React.ReactNode;
    /** @default false */
    disabled?: boolean;
    /** Marks the drop target invalid; shows `errorMessage` in place of the hint/description. */
    error?: boolean;
    errorMessage?: React.ReactNode;
    /** Forwarded to the hidden file input. */
    accept?: string;
    /** @default true */
    multiple?: boolean;
    /** Called with the chosen files, from either a drop or the file picker. */
    onFilesSelected?: (files: FileList) => void;
}
export type DropzoneFileStatus = "uploading" | "uploaded" | "error";
export interface DropzoneFileItemProps extends useRender.ComponentProps<"div"> {
    /** The file name shown in the row. */
    name: string;
    /** @default "uploaded" */
    status?: DropzoneFileStatus;
    /** 0–100; shown while `status` is `"uploading"`. */
    progress?: number;
    errorMessage?: React.ReactNode;
    /** Called when the remove action is activated (hidden while uploading). */
    onRemove?: () => void;
}
/** The drop target itself; `Dropzone.FileItem` lists the files chosen through it. */
export declare const Dropzone: React.ForwardRefExoticComponent<Omit<DropzoneProps, "ref"> & React.RefAttributes<HTMLDivElement>> & {
    FileItem: React.ForwardRefExoticComponent<Omit<DropzoneFileItemProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
};
//# sourceMappingURL=Dropzone.d.ts.map