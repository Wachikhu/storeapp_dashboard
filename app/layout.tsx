import type { Metadata } from "next";
import { Inter, Anuphan } from "next/font/google";
import "./globals.css";
import { getDashboardData } from "@/lib/data";
import { DashboardProvider } from "@/components/DashboardProvider";
import { TopNav } from "@/components/TopNav";
import { FilterBar } from "@/components/FilterBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const anuphan = Anuphan({
  variable: "--font-anuphan",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stock Executive Dashboard",
  description: "แดชบอร์ดสำหรับผู้บริหารดูข้อมูลสต็อกสินค้า",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = await getDashboardData();

  return (
    <html
      lang="th"
      className={`${inter.variable} ${anuphan.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <DashboardProvider data={data}>
          <TopNav />
          <div className="h-16" aria-hidden />
          <FilterBar />
          <main className="mx-auto w-full max-w-[1400px] flex-1 px-6 py-6">
            {children}
          </main>
        </DashboardProvider>
      </body>
    </html>
  );
}
