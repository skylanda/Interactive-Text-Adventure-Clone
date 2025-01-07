import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import NavBar from "@/components/navbar/navbar";
import { ThemeProvider } from "@/lib/theme/theme-provider";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Group7 Game",
  description: "Group7 Game",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <body
          className={`${geistSans.variable} ${geistMono.variable} bg-white text-base antialiased dark:bg-gray-800 dark:text-white`}
        >
          <AuthProvider>
            <NavBar />
            <div className="pt-16">{children}</div>
          </AuthProvider>
        </body>
      </ThemeProvider>
    </html>
  );
}
