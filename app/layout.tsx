import localFont from 'next/font/local'
import "./globals.css";

import { cn } from "@/lib/utils";
// import { ThemeProvider } from "@/components/custom/theme-provider";
// import { Toaster } from "react-hot-toast";

const arad = localFont({
  src: [
    {
      path: '../public/fonts/AradFD-RegularDots2.woff2',
      weight: '400',
      style: 'normal'
    },
    {
      path: '../public/fonts/AradFD-MediumDots2.woff2',
      weight: '500',
      style: 'normal'
    },
    {
      path: '../public/fonts/AradFD-SemiBoldDots2.woff2',
      weight: '600',
      style: 'normal'
    },
    {
      path: '../public/fonts/AradFD-BoldDots2.woff2',
      weight: '700',
      style: 'normal'
    },
    {
      path: '../public/fonts/AradFD-ExtraBoldDots2.woff2',
      weight: '800',
      style: 'normal'
    },
  ],
  variable: "--font-arad",
  display: 'swap',
});

const rastin = localFont({
  src: [
    {
      path: '../public/fonts/Digi Rastin Bold.ttf',
    },
  ],
  variable: "--font-rastin",
  display: 'swap',
});


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="rtl"
      suppressHydrationWarning
      className={cn("h-full", "antialiased", arad.variable, rastin.variable, "font-arad")}
    >
      <body>
        {/* <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        > */}
          {children}

          {/* <Toaster /> */}
        {/* </ThemeProvider> */}

      </body>
    </html>
  );
}
