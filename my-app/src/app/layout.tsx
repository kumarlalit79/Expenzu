import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Expenzu — Your Money. Your Control.",
  description:
    "Personal expense and finance management for INR, with customizable categories, budgets, and insights.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Expenzu",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#051937",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}