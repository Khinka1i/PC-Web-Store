import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ProductsProvider from "@/components/ProductsProvider";
import { getProducts } from "@/lib/products";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VoltForge — PC Parts, Prebuilt PCs & Accessories",
  description: "Shop CPUs, graphics cards, prebuilt gaming PCs, monitors and more.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const products = await getProducts();
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col text-zinc-100">
        <ProductsProvider products={products}>
          <Header products={products} />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </ProductsProvider>
      </body>
    </html>
  );
}
