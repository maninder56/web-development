import type { Metadata } from 'next';
import './globals.css';
import { kedebideriRegular, michromaRegular } from './fonts';
import '@/styles/variables.css'; 
import Navigation from '@/components/navigation';

export const metadata: Metadata = {
  metadataBase: new URL("https://maninderportfolio.co.uk"), 
  
  title: {
    default: "Portfolio Website",
    template: "%s | Portfolio",
  },

  description: "A portfolio website showcasing past projects, technical skills, and experience in software development.",

  icons: {
    icon: [
      {
        url: "/icons/favicon/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/icons/favicon/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/icons/favicon/favicon.ico",
        sizes: "any",
      },
    ],
    apple: [
      {
        url: "/icons/favicon/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    shortcut: ["/icons/favicon/favicon.ico"],
  },

  manifest: "/icons/favicon/site.webmanifest",

  openGraph: {
    title: "Portfolio Website",
    description:
      "Explore my portfolio, previous projects, technical skills, and experience in software development.",
    siteName: "My Portfolio",
    type: "website",
    locale: "en_GB",
    // images: [
    //   {
    //    Need to add image
    //     url: "/og-image.png",
    //     width: 1200,
    //     height: 630,
    //     alt: "My Developer Portfolio",
    //   },
    // ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Portfolio Website",
    description:
      "Explore my projects, technical skills, and experience in software development.",
    // Need to add image
    // images: ["/og-image.png"],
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

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='en'
      className={`${kedebideriRegular.variable} ${michromaRegular.variable} h-full antialiased`}
    >
      <body className='min-h-full flex flex-col bg-surface-background'>
        <Navigation />
        <main className='flex-1'>{children}</main>
      </body>
    </html>
  );
}
