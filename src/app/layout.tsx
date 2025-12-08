import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { ResumeContextProvider } from "@/hooks/useResume";
import { ModalContextProvider } from "@/hooks/useModal";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Resume Builder",
  description: "Resume Building Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} ${outfit.variable}`}>
        <ModalContextProvider>
          <ResumeContextProvider>{children}</ResumeContextProvider>
        </ModalContextProvider>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
