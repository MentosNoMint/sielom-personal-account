import type { Metadata } from "next";
import { Wix_Madefor_Display } from "next/font/google";
import "./globals.css";

const wixDisplay = Wix_Madefor_Display({
  subsets: ["latin"],
  variable: "--font-wix-display",
});

export const metadata: Metadata = {
  title: "Кабинет студента",
  description: "Личный кабинет студента СИэУиП",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${wixDisplay.className} antialiased`}>
        <div className="flex w-full justify-center bg-white">
          <div className="w-full px-3 max-lg:pb-25 lg:max-w-250">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
