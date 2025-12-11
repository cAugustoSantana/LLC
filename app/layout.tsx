import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "30DDM LLC – Software & Digital Services",
  description:
    "30DDM LLC is a Delaware-based software company focused on building practical, cloud-based tools for real businesses. We develop event infrastructure, digital commerce systems, and internal software platforms.",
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
