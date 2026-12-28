
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EXILE FLIPPER | POE 2 Currency Scanner",
  description:
    "Path of Exile 2 currency flipping and gold efficiency dashboard.",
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
