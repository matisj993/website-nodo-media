'use client'

import { FooterComponent } from "@/components/FooterComponent/FooterComponent";
import { NavbarComponent } from "@/components/NavbarComponent/NavbarComponent";
import type { Metadata } from "next";
import { montserrat } from "@/app/utils/font"
import '@/app/utils/styles/global.css'
import GoogleTagManager from "../utils/googleTagManager/googleTagManager";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const recaptchaKey: string | undefined =
  process?.env?.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  return (
    <html>
      <body className={montserrat.className}>
      <GoogleTagManager/>
      <GoogleReCaptchaProvider reCaptchaKey={recaptchaKey ?? "NOT DEFINED"}>
        <NavbarComponent />
        {children}
        <FooterComponent />
      </GoogleReCaptchaProvider>
      </body>
    </html>

  );
}
