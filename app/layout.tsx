import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Showcase - Premium Design Suite",
  description: "Explore NewIcons, ColorSpace, Colorgen, ColorGo, NewVebSite, and Brick Negotiate - a premium design ecosystem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
