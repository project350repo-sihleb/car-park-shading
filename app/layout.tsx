import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://carparkshading.online-web.co.za"),
  title: "Car Park Shading | Premium Carports & Shade Structures South Africa",
  description: "Premium carports, cantilever structures, shade sails, blinds, pool covers and custom outdoor solutions. Based in Pretoria, serving all of South Africa.",
  openGraph: {
    title: "Car Park Shading",
    description: "Engineered shade. Designed to last.",
    type: "website",
    images: ["/images/cps-project-13.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
