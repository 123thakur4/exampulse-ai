// "use client";

// import { useEffect } from "react";
// import { Public_Sans, Inter, Poppins } from "next/font/google";
// import { useAppStore } from "@/store/useAppStore";
// import "./globals.css";

// const publicSans = Public_Sans({
//   subsets: ["latin"],
//   variable: "--font-public-sans",
//   weight: ["400", "500", "600", "700", "800", "900"],
// });

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
//   weight: ["400", "500", "600", "700"],
// });

// const poppins = Poppins({
//   subsets: ["latin"],
//   variable: "--font-poppins",
//   weight: ["600", "700"],
// });

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   const themeMode = useAppStore((state) => state.themeMode);

//   useEffect(() => {
//     document.documentElement.dataset.theme = themeMode;
//   }, [themeMode]);

//   return (
//     <html
//       lang="en"
//       data-theme="light"
//       className={`${publicSans.variable} ${inter.variable} ${poppins.variable}`}
//     >
//       <head>
//         <title>ExamPulse AI</title>
//         <meta
//           name="description"
//           content="AI-powered current affairs and exam preparation platform."
//         />
//         <link
//           rel="stylesheet"
//           href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
//         />
//       </head>
//       <body className="antialiased min-h-screen bg-background text-on-background selection:bg-primary-fixed">
//         {children}
//       </body>
//     </html>
//   );
// }
"use client";

import { useEffect } from "react";
import { Public_Sans, Inter, Poppins } from "next/font/google";
import { useAppStore } from "@/store/useAppStore";
import AuthGate from "@/components/AuthGate";
import "./globals.css";

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeMode = useAppStore((state) => state.themeMode);

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
  }, [themeMode]);

  return (
    <html
      lang="en"
      data-theme="light"
      className={`${publicSans.variable} ${inter.variable} ${poppins.variable}`}
    >
      <head>
        <title>ExamPulse AI</title>
        <meta
          name="description"
          content="AI-powered current affairs and exam preparation platform."
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="antialiased min-h-screen bg-background text-on-background selection:bg-primary-fixed">
        <AuthGate>{children}</AuthGate>
      </body>
    </html>
  );
}