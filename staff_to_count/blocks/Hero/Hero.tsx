/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef } from "react";
import styles from "./Hero.module.scss";
import backgroundImage from "./hero.png";
import Heading from "components/UI/Heading/Heading";
import border from "assets/border.png";
import rock from "./rock.png";
import sky from "./sky.png";
import gsap from "gsap/dist/gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import cs from "classnames";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);
const Hero = ({ title }: any) => {
    const rockRef = useRef(null);
    const skyRef = useRef(null);
    const heroRef = useRef(null);
    useEffect(() => {
        gsap.to(rockRef.current, {
            yPercent: -50,
            ease: "none",
            scrollTrigger: {
                trigger: heroRef.current,
                scrub: 1,
            },
        });
        gsap.to(".herotitle", {
            yPercent: 40,
            ease: "none",
            scrollTrigger: {
                trigger: ".herotitle",
                scrub: 1,
            },
        });
        gsap.to(skyRef.current, {
            ease: "none",
            scrollTrigger: {
                trigger: skyRef.current,
                scrub: 1,
            },
        });
    }, []);
    return (
        <section ref={heroRef} className={styles.hero}>
            <Heading
                as={"h1"}
                className={cs(styles.hero__title, "herotitle")}
                color="white"
                size="hero"
            >
                {title}
            </Heading>
            <img
                ref={rockRef}
                src={rock.src}
                alt="img"
                className={styles.rockImage}
            />
            {/* <img
                ref={skyRef}
                src={sky.src}
                alt="img"
                className={styles.skyImage}
            /> */}
            <div className={styles.sky} />
            <img
                src={border.src}
                alt="img"
                className={styles.hero__borderBottom}
            />
        </section>
    );
};

export default Hero;
