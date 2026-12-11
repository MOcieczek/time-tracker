import type { ThumbnailColor } from "@skeptic-ds/ui";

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

/** The same colour for a person or client every time. */
export function colorFor(id: string): ThumbnailColor {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return COLORS[hash % COLORS.length];
}

export function initialsOf(name: string): string {
  const words = name.match(/[\p{L}\p{N}]+/gu) ?? [];
  return words
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}
