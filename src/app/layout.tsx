import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Minevia — Make Your Mark",
  description:
    "An independent space to connect, create, and shape the communities you care about.",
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
      <body>{children}</body>
    </html>
  );
}
