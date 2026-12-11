"use client";

import { Building } from "iconoir-react";
import { Thumbnail, type ThumbnailSize } from "@skeptic-ds/ui";
import { colorFor, initialsOf } from "@/lib/identity";

/** A client's logo, or their initials on a colour of their own. */
export function ClientThumbnail({
  id,
  name,
  logoUrl,
  size,
}: {
  id: string;
  name: string;
  logoUrl: string | null;
  size?: ThumbnailSize;
}) {
  return (
    <Thumbnail.Root
      size={size}
      color={logoUrl ? undefined : colorFor(id)}
      aria-label={name || "Client logo"}
    >
      {logoUrl ? <Thumbnail.Image src={logoUrl} alt="" /> : null}
      <Thumbnail.Fallback>{initialsOf(name) || <Building />}</Thumbnail.Fallback>
    </Thumbnail.Root>
  );
}
