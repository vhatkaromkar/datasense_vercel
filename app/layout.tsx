import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "DataSense — Turn Data Into Decisions",
  description: "Securely upload, explore and understand your data with DataSense."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}