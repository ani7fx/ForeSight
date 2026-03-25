import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ForeSight",
  description: "Simulate audience reactions before you spend real ad budget.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
