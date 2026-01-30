import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "AFH Permit Consultant | Design Agent + Moltbot Automation",
  description:
    "AFH permit automation for WA: drawings, specs, forms. Consultant curriculum for AFH Initial Inspection Preparation (WABO, DSHS, WAC).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Nav />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
