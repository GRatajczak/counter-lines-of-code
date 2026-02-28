/* eslint-disable @next/next/no-img-element */
import Container from "@/components/Global/Container";
import React, { useEffect } from "react";
import { IProps } from "./ThankYou.model";
import HeadingAndText from "@/components/HeadingAndText/HeadingAndText";
import styles from "./ThankYou.module.scss";

const ThankYou: React.FC<IProps> = ({ title, content, image }) => {
    useEffect(() => {
        if (typeof window !== "undefined") {
            localStorage.removeItem("next-cart");
        }
    }, []);
    return (
        <div className={styles.container}>
            <img src={image.sourceUrl} alt={image.altText} />
            <div className={styles.background}></div>
            <Container noMarginBottom>
                <div>
                    <HeadingAndText
                        className={styles.whiteText}
                        heading={title}
                        content={content}
                    />
                </div>
            </Container>
        </div>
    );
};
export default ThankYou;
