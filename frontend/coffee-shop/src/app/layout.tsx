
import type { Metadata } from "next";
import "./globals.css";
import "@/styles/variables.css"; 
import { cause, naumGothic } from "./fonts";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";


const baseRoute = '/coffee-shop'; 

export const metadata: Metadata = {
  metadataBase: new URL("https://maninderportfolio.co.uk"), 

  title: {
    default: "Coffee Shop",
    template: "%s | Coffee Shop",
  },

  description:
    "Discover our coffee shop, serving freshly brewed coffee, delicious pastries, and a welcoming space to relax and enjoy.",

  
  icons: {
    icon: [
      {
        url: `${baseRoute}/icons/favicon/favicon-16x16.png`,
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: `${baseRoute}/icons/favicon/favicon-32x32.png`,
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: `${baseRoute}/icons/favicon/favicon.ico`,
        sizes: "any",
      },
    ],
    apple: [
      {
        url: `${baseRoute}/icons/favicon/apple-touch-icon.png`,
        sizes: "180x180",
        type: "image/png",
      },
    ],
    shortcut: [`${baseRoute}/icons/favicon/favicon.ico`],
  },

  manifest: `${baseRoute}/icons/favicon/site.webmanifest`,

  openGraph: {
    title: "Coffee Shop",
    description:
      "Explore our coffee shop, featuring freshly brewed coffee, delicious pastries, and a welcoming atmosphere.",
    siteName: "Coffee Shop",
    type: "website",
    locale: "en_GB",
    // images: [
    //   {
    //    Need to add image
    //     url: `${baseRoute}/og-image.png`,
    //     width: 1200,
    //     height: 630,
    //     alt: "Coffee Shop",
    //   },
    // ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Coffee Shop",
    description:
      "Freshly brewed coffee, delicious pastries, and a welcoming space to relax.",
    // Need to add image 
    // images: [`${baseRoute}/og-image.png`],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cause.variable} ${naumGothic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface-background">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
