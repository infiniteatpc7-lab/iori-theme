import type { Metadata } from "next";
import Script from "next/script";
import "./elementor.css";
import Preloader from "@/components/layout/Preloader";
import Header from "@/components/layout/Header";
import MobileMenu from "@/components/layout/MobileMenu";
import Footer from "@/components/layout/Footer";
import IoriScripts from "@/components/IoriScripts";

export const metadata: Metadata = {
  title: {
    default: "Iori - Multipurpose Startup & SaaS Theme",
    template: "%s | Iori",
  },
  description:
    "Iori Multipurpose Startup, SaaS & Agency website built with Next.js for maximum SEO, Core Web Vitals, and 1:1 visual fidelity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link
          rel="icon"
          href="/assets/imgs/template/favicon.svg"
          type="image/svg+xml"
        />
        <link
          rel="stylesheet"
          href="https://fonts.bunny.net/css?family=chivo:700|manrope:400,500,700,800|shippori-mincho:700,800"
        />
        <link rel="stylesheet" href="/assets/css/plugins/bootstrap.css" />
        <link rel="stylesheet" href="/assets/css/vendors/normalize.css" />
        <link rel="stylesheet" href="/assets/css/plugins/animate.css" />
        <link rel="stylesheet" href="/assets/css/plugins/animate.min.css" />
        <link rel="stylesheet" href="/assets/css/plugins/jquery-ui.css" />
        <link rel="stylesheet" href="/assets/css/plugins/magnific-popup.css" />
        <link rel="stylesheet" href="/assets/css/plugins/perfect-scrollbar.css" />
        <link rel="stylesheet" href="/assets/css/plugins/select2.min.css" />
        <link rel="stylesheet" href="/assets/css/plugins/slick.css" />
        <link rel="stylesheet" href="/assets/css/plugins/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/assets/css/vendors/uicons-regular-rounded.css" />
        <link rel="stylesheet" href="/assets/css/vendors/uicons-regular-straight.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>
      <body>
        <Preloader />
        <Header />
        <MobileMenu />
        <main className="main">{children}</main>
        <Footer />
        <Script src="/assets/js/vendors/jquery.min.js" strategy="beforeInteractive" />
        <Script id="jquery-compat" strategy="beforeInteractive">
          {`if (typeof window !== "undefined" && window.jQuery && !window.jQuery.isFunction) { window.jQuery.isFunction = function(obj) { return typeof obj === "function"; }; }`}
        </Script>
        <IoriScripts />
      </body>
    </html>
  );
}
