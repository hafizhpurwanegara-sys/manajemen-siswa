import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/App-sidebar"


const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight:["400","700"],
});


export const metadata: Metadata = {
  title: "Manajemen-Siswa",
  description: "applikasi Manajeman Siswa Untuk Kelas Industri",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable } antialiased`}
      >
            {children}
      </body>
    </html>
  );
}
