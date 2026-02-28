import { NextSeo } from "next-seo";
import React, { useEffect, useState } from "react";
import Footer from "../Global/Footer";
import Header from "../Global/Header";
import { motion } from "framer-motion";
import styles from "./Layout.module.scss";
import { useRouter } from "next/router";
import Logo from "components/UI/Icons/Logo";
import LogoBlack from "assets/logo-black.png";
import Image from "next/image";
interface LayoutProps {
    children: React.ReactNode;
    header?: any;
    seoIndex: boolean;
    seo: any;
    footer?: any;
    options?: any;
    noFooter?: boolean;
    noHeader?: boolean;
}

const Layout: React.FC<LayoutProps> = ({
    children,
    header,
    seoIndex,
    seo,
    footer,
    options,
    noHeader,
    noFooter,
}) => {
    const router = useRouter();
    const [loader, setLoader] = useState<boolean>(false);

    useEffect(() => {
        const handleStart = (url: string) => url !== router.asPath && setLoader(true);
        const handleEnd = () => {
            setTimeout(() => {
                setLoader(false);
            }, 1000);
        };

        router.events.on("routeChangeStart", handleStart);
        router.events.on("routeChangeComplete", handleEnd);
        router.events.on("routeChangeError", handleEnd);
        return () => {
            router.events.off("routeChangeStart", handleStart);
            router.events.off("routeChangeComplete", handleEnd);
            router.events.off("routeChangeError", handleEnd);
        };
    });

    const variants = {
        hidden: { scaleX: 1 },
        visible: { scaleX: 0 },
    };
    const logoVariants = {
        hidden: { opacity: 0, transform: "translate(-50%, -50%) scale(0)" },
        visible: { opacity: 1, transform: "translate(-50%, -50%) scale(1)" },
    };
    const childrenVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
    };
    return (
        <>
            {!noHeader && <Header links={header} />}
            <NextSeo
                noindex={seoIndex}
                nofollow={seoIndex}
                {...seo}
                description={seo.metaDesc || ""}
                openGraph={{
                    images: [
                        {
                            url: "http://gratajczak.stronazen.pl/letki/wp-content/uploads/2022/11/1661382995019-scaled-e1669566522953.jpg",
                        },
                    ],
                }}
            />
            <motion.div
                variants={variants}
                animate={loader ? "hidden" : "visible"}
                initial={{ scaleX: 1 }}
                exit={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
                className={styles.overlayOne}
            />
            <motion.div
                animate={loader ? "hidden" : "visible"}
                variants={variants}
                exit={{ scaleX: 1 }}
                initial={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
                className={styles.overlayTwo}
            />
            <motion.img
                variants={logoVariants}
                transition={{ delay: loader ? 0.5 : 0 }}
                animate={loader ? "visible" : "hidden"}
                className={styles.logo}
                src={LogoBlack.src}
            />

            <motion.div variants={childrenVariants} animate={!loader ? "visible" : "hidden"}>
                {children}
            </motion.div>
            {!noFooter && <Footer links={footer} options={options} />}
        </>
    );
};

export default Layout;
