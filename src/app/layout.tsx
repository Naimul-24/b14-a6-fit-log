import type { Metadata } from "next";
import "./globals.css";
import { PlanProvider } from "@/context/plan-context";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
export const metadata: Metadata = {
  title: "FitLog — Train With Intent",
  description: "A focused gym companion to plan, save, and track your lifts.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <PlanProvider>
          <Navbar />
          {children}
          <Footer />
        </PlanProvider>
      </body>
    </html>
  );
}
