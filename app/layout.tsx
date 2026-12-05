import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://gayatriart.co"),
  title: {
    default: "Gayatri Art | Signage & Fabrication, Mumbai",
    template: "%s | Gayatri Art",
  },
  description:
    "Custom sign boards, illuminated letters, ACP cladding, society name boards and flex printing from Mumbai to projects across India.",
  keywords: [
    "sign board maker Mumbai",
    "ACP cladding Mumbai",
    "acrylic sign board",
    "LED neon sign",
    "stainless steel letters",
    "society name board",
    "flex printing Mumbai",
    "glow sign board",
  ],
  authors: [{ name: "Gayatri Art" }],
  creator: "Gayatri Art",
  openGraph: {
    title: "Gayatri Art — Signage, Fabrication & Printing",
    description:
      "Signage, fabrication and printing for businesses, buildings and societies.",
    type: "website",
    locale: "en_IN",
    siteName: "Gayatri Art",
    images: [
      {
        url: "/gayatri-art-landing-black.png",
        width: 1672,
        height: 941,
        alt: "Gayatri Art signage, fabrication and printing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gayatri Art — Signage, Fabrication & Printing",
    description:
      "Signage, fabrication and printing for businesses, buildings and societies.",
    images: ["/gayatri-art-landing-black.png"],
  },
  icons: {
    icon: "/brand/gayatri-art-logo.png",
    shortcut: "/brand/gayatri-art-logo.png",
    apple: "/brand/gayatri-art-logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
