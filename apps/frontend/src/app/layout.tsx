import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "HouseBuddy — Home Services Made Simple",
    template: "%s | HouseBuddy",
  },
  description:
    "Connect with trusted local workers for cleaning, repairs, and every home task. Quality service, your neighborhood.",
  keywords: ["home services", "cleaning", "repairs", "local workers"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}
