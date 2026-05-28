import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { Web3Provider } from "@/context/Web3Provider";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EmberDEX — Decentralized Exchange",
  description: "Trade, provide liquidity, and earn rewards on EmberDEX — the next-generation decentralized exchange.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-dark-900 text-white antialiased`}>
        <Web3Provider>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#1a1a24",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "12px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              },
              success: {
                iconTheme: { primary: "#ff3333", secondary: "#fff" },
              },
              error: {
                iconTheme: { primary: "#ff4444", secondary: "#fff" },
              },
            }}
          />
        </Web3Provider>
      </body>
    </html>
  );
}
