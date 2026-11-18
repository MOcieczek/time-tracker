import type { Metadata } from "next";
import "@skeptic-ds/tokens/css";
import "@skeptic-ds/ui/fonts.css";
import "@skeptic-ds/ui/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Time Tracker",
  description: "Hours and billing, one seat.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
