/* eslint-disable @next/next/no-img-element */
import Container from "@/components/Global/Container";
import React, { useEffect } from "react";
import { IProps } from "./AboutUsContent.model";
import Content from "@/components/UI/Content";
import Button from "@/components/UI/Button";
import styles from "./AboutUsContent.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation } from "swiper";
import gsap from "gsap/dist/gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import cs from "classnames";

gsap.registerPlugin(ScrollTrigger);

const AboutUsContent: React.FC<IProps> = ({
    firstparagraph,
    secondparagraph,
    link,
    firstimage,
    secondimage,
    thirdimage,
}) => {
    useEffect(() => {
        let index = 0;
        for (const _ of [firstimage, secondimage, thirdimage]) {
            gsap.to(".image-a-" + index, {
                yPercent: -40 + index * 10,
                duration: 0.3 + index / 10,
                ease: "none",
                scrollTrigger: {
                    delay: index !== 0 ? 0.2 : 0,
                    trigger: ".cotainerimage-a",
                    scrub: 1,
                },
            });
            index++;
        }
    }, []);
    return (
        <Container narrow className={styles.mobileContainer}>
            <>
                <div className={styles.firstParagraph}>
                    <Content className={styles.contentAboutUs} content={firstparagraph} />
                </div>
                <div className={cs(styles.desctopView, styles.imageWrapper, "cotainerimage-a")}>
                    <img
                        className={cs(styles.image, "image-a-0")}
                        src={secondimage.sourceUrl}
                        alt={secondimage.altText}
                        height={420}
                        width={340}
                    />
                    <div className={styles.innerImageWrapper}>
                        <img
                            className={cs(styles.image, "image-a-1")}
                            src={firstimage.sourceUrl}
                            alt={firstimage.altText}
                            height={420}
                            width={340}
                        />
                        <img
                            className={cs(styles.image, "image-a-2")}
                            src={thirdimage.sourceUrl}
                            alt={thirdimage.altText}
                            height={420}
                            width={340}
                        />
                    </div>
                </div>

                <div className={cs(styles.imageWrapperMobile, styles.mobileView)}>
                    <Swiper
                        spaceBetween={30}
                        slidesPerView={1.3}
                        draggable
                        modules={[Navigation]}
                        centeredSlides
                    >
                        <SwiperSlide>
                            <div>
                                <img
                                    className={styles.image}
                                    src={secondimage.sourceUrl}
                                    alt={secondimage.altText}
                                />
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div>
                                <img
                                    className={styles.image}
                                    src={firstimage.sourceUrl}
                                    alt={firstimage.altText}
                                />
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div>
                                <img
                                    className={styles.image}
                                    src={thirdimage.sourceUrl}
                                    alt={thirdimage.altText}
                                />
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>

                <div className={styles.firstParagraph}>
                    <Content className={styles.contentAboutUs} content={secondparagraph} />
                    {link && (
                        <Button className={styles.buttonAboutUs} asLink href={link}>
                            <> Wejdź na bloga!</>
                        </Button>
                    )}
                </div>
            </>
        </Container>
    );
};

export default AboutUsContent;
