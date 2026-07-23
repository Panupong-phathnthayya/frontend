import { Prompt } from "next/font/google";
import "./globals.css";
import Navber from "@/component/Navigation"

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300"],
  variable: "--font-prompt",
});

export const metadata = {
  title: "ขายดีดีไซด์",
  description: "ร้านขายดีเสื้อมือสองเชียงใหม่",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${prompt.variable} h-full antialiased`}
    >
      <body style={{ fontFamily: 'var(--font-prompt), sans-serif' }}>
        <Navber />
        {children}
        </body>
    </html>
  );
}
