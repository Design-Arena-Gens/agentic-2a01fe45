import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Creative Design Portfolio",
  description: "Showcasing innovative graphic design work",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
