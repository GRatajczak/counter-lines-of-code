import { useEffect } from "react";
import "../styles/globals.css";
import type { AppProps } from "next/app";
import { CartProvider } from "context/CartContext";
import Cookies from "@/components/Global/Cookies";
import { AnimatePresence } from "framer-motion";
import Head from "next/head";
import { Analytics } from "@vercel/analytics/react";

function MyApp({ Component, pageProps, router }: AppProps) {
    useEffect(() => {
        import("react-facebook-pixel")
            .then((x) => x.default)
            .then((ReactPixel) => {
                ReactPixel.init("1348588995900931"); // facebookPixelId
                ReactPixel.pageView();

                router.events.on("routeChangeComplete", () => {
                    ReactPixel.pageView();
                });
            });
    }, [router.events]);
    const smoothScroll = "html {scroll-behavior: smooth;}";

    return (
        <>
            <CartProvider>
                {router.pathname === "/produkt/[slug]" && (
                    <Head>
                        <style>{smoothScroll}</style>
                    </Head>
                )}
                <AnimatePresence
                    initial={false}
                    mode="wait"
                    onExitComplete={() => window.scrollTo(0, 0)}
                >
                    <Component key={router.asPath} {...pageProps} />
                </AnimatePresence>
                <Cookies />
            </CartProvider>
            <Analytics />
        </>
    );
}

export default MyApp;
