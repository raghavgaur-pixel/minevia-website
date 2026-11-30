import type { Metadata } from "next";
import { CustomCursor } from "@/components/custom-cursor";
import "./globals.css";

export const metadata: Metadata = {
  title: "Minevia — Find Your Own World",
  description:
    "A different kind of community. Built around the people who make every moment worth coming back for.",
  applicationName: "Minevia",
  icons: {
    icon: "/minevia-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
