import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { PosthogProvider } from "@/components/PosthogProvider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_SITE_NAME ?? "YOM Product",
  description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION ?? "Built with yom-template",
  openGraph: {
    title: process.env.NEXT_PUBLIC_SITE_NAME ?? "YOM Product",
    description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION ?? "Built with yom-template",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
    siteName: process.env.NEXT_PUBLIC_SITE_NAME ?? "YOM Product",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: process.env.NEXT_PUBLIC_SITE_NAME ?? "YOM Product",
    description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION ?? "Built with yom-template",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={geist.className}>
          <PosthogProvider>
            {children}
            <Toaster />
          </PosthogProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
