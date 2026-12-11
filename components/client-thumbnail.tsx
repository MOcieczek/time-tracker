"use client";

import { Building } from "iconoir-react";
import { Thumbnail, type ThumbnailColor, type ThumbnailSize } from "@skeptic-ds/ui";

const COLORS: ThumbnailColor[] = [
  "blue",
  "teal",
  "orange",
  "purple",
  "pink",
  "green",
  "red",
  "yellow",
];

/** The same colour for a client every time. */
function colorFor(id: string): ThumbnailColor {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return COLORS[hash % COLORS.length];
}

function initialsOf(name: string): string {
  const words = name.match(/[\p{L}\p{N}]+/gu) ?? [];
  return words
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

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
