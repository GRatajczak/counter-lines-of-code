/* eslint-disable @next/next/no-img-element */
import React, { useEffect } from "react";
import { IProps } from "./AboutCenter.model";
import Container from "@/components/Global/Container";
import HeadingAndText from "@/components/HeadingAndText/HeadingAndText";
import styles from "./AboutCenter.module.scss";
import gsap from "gsap/dist/gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import Button from "components/UI/Button";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation } from "swiper";

gsap.registerPlugin(ScrollTrigger);

const AboutCenter: React.FC<IProps> = ({ title, content, images }) => {
    useEffect(() => {
        let index = 0;
        for (const _ of images) {
            gsap.to(".image-" + index, {
                yPercent: index === 1 ? -15 : -20,
                duration: 0.3 + index / 5,
                ease: "none",
                scrollTrigger: {
                    delay: index === 1 ? 0.2 : 0,
                    trigger: ".cotainerimage",
                    scrub: 1,
                },
            });
            index++;
        }
    }, []);

    return (
        <>
            <Container className={styles.desctopView} noMarginBottom>
                <div className="cotainerimage">
                    <HeadingAndText heading={title} content={content} />
                    <div>
                        <div className={styles.imageWrapper}>
                            {images.map((image, index) => {
                                return (
                                    <img
                                        key={index}
                                        className={"image-" + index}
                                        src={image.image.sourceUrl}
                                        alt={image.image.altText}
                                    />
                                );
                            })}
                        </div>
                        <Button asLink href="/o-nas" className={styles.button}>
                            <>Zobacz więcej</>
                        </Button>
                    </div>
                </div>
            </Container>
            <div className={styles.mobileView}>
                <Container>
                    <HeadingAndText heading={title} content={content} />
                </Container>
                <div className={styles.imageWrapper}>
                    <Swiper
                        spaceBetween={30}
                        slidesPerView={1.2}
                        draggable
                        modules={[Navigation]}
                        centeredSlides
                    >
                        {images.map((image, index) => {
                            return (
                                <SwiperSlide key={index}>
                                    <img src={image.image.sourceUrl} alt={image.image.altText} />
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                </div>
                <Button asLink href="/o-nas" className={styles.button}>
                    <>Zobacz więcej</>
                </Button>
            </div>
        </>
    );
};

export default AboutCenter;
