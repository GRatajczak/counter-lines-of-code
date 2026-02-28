/* eslint-disable @next/next/no-img-element */
import React from "react";
import styles from "./404.module.scss";
import Button from "@/components/UI/Button";
import border from "assets/border.png";
import Heading from "@/components/UI/Heading/Heading";
import image from "./404.png";
import { NextSeo } from "next-seo";

const Page404 = () => {
    const seoIndex = process.env.NEXT_PUBLIC_ENV_VERSION === "preview";

    return (
        <div className={styles.page404}>
            <NextSeo noindex={seoIndex} nofollow={seoIndex} />
            <img src={image.src} alt={"404 page image"} className={styles.backgroundImage} />
            <img src={border.src} className={styles.border} alt="border image" />
            <Heading size="hero">404</Heading>
            <p>
                Tego nie mamy ale sprawdź sklep! <br />
                Tam to może być
            </p>
            <div className={styles.wrapper}>
                <Button asLink href="/">
                    <>Home</>
                </Button>
                <Button asLink href="/sklep">
                    <>Sklep</>
                </Button>
            </div>
        </div>
    );
};

export default Page404;
