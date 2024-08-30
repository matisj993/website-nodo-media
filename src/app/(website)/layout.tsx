
import { FooterComponent } from "@/components/FooterComponent/FooterComponent";
import { NavbarComponent } from "@/components/NavbarComponent/NavbarComponent";
import type { Metadata } from "next";
import { montserrat } from "@/app/utils/font"
import '@/app/utils/styles/global.css'
import GoogleTagManager from "../utils/googleTagManager/googleTagManager";



export const metadata: Metadata = {
  title: "Nodo - Paid Media Solutions",
  description: "...",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <html>
      <body className={montserrat.className}>
      <GoogleTagManager/>
      <NavbarComponent />
       {children}
      <FooterComponent />
      </body>
    </html>

  );
}
