/* eslint-disable @next/next/no-img-element */
import Container from "@/components/Global/Container";
import React, { useEffect, useRef } from "react";
import { IProps } from "./Image.model";
import styles from "./Image.module.scss";
import gsap from "gsap/dist/gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import cs from "classnames";

gsap.registerPlugin(ScrollTrigger);

const Image: React.FC<IProps> = ({ image }) => {
    const imageRef = useRef(null);
    useEffect(() => {
        gsap.to(imageRef.current, {
            yPercent: -30,
            duration: 0.8,
            ease: "none",
            scrollTrigger: {
                trigger: ".widthimagecontainer",
                scrub: 1,
            },
        });
    }, []);
    return (
        <Container className={cs(styles.imageContainer, "widthimagecontainer")}>
            <img
                ref={imageRef}
                src={image.sourceUrl}
                alt={image.altText}
                className={styles.image}
            />
        </Container>
    );
};

export default Image;
