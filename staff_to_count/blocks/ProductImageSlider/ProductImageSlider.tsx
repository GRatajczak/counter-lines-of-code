/* eslint-disable @next/next/no-img-element */
import Container from "@/components/Global/Container";
import React from "react";
import { IProps } from "./ProductImageSlider.model";
import styles from "./ProductImageSlider.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation } from "swiper";
import Content from "@/components/UI/Content";
import { useWindowSize } from "hooks/useWindowSize";

const ProductImageSlider: React.FC<IProps> = ({ images, content, productInfo }) => {
    const size: any = useWindowSize();
    return (
        <Container>
            <div id="description" className={styles.wrapper}>
                <div className={styles.contentWrapper}>
                    {/* <div className={styles.descWrapper}>
                        <p className={styles.boldText}>Wymiary:</p>
                        {content.height && content.width && content.length ? (
                            <div className={styles.contentText}>
                                {content.height} x {content.width} x {content.length} cm
                            </div>
                        ) : (
                            <div className={styles.contentText}>
                                {productInfo ? (
                                    <div className={styles.contentText}>
                                        {productInfo.height} x {productInfo.width} x{" "}
                                        {productInfo.length} cm
                                    </div>
                                ) : (
                                    "Wybierz opcję"
                                )}
                            </div>
                        )}
                    </div>
                    {content.weight ? (
                        <div className={styles.descWrapper}>
                            <p className={styles.boldText}>Waga:</p>
                            <div className={styles.contentText}>{content.weight} kg</div>
                        </div>
                    ) : (
                        productInfo?.weigth && (
                            <div className={styles.descWrapper}>
                                <p className={styles.boldText}>Waga:</p>
                                <div className={styles.contentText}>{productInfo.weight} kg</div>
                            </div>
                        )
                    )} */}
                    <p className={styles.boldText}>Opis:</p>
                    <Content content={content.description} className={styles.grayColor} />
                </div>
                <div className={styles.imageWrapper}>
                    <Swiper
                        spaceBetween={30}
                        slidesPerView={size?.width > 1000 ? 1.7 : 1}
                        draggable
                        modules={[Navigation]}
                    >
                        {images?.edges.map((image: any, index: number) => {
                            return (
                                <SwiperSlide className={styles.slide} key={index}>
                                    <img
                                        src={image.node.sourceUrl}
                                        alt={image.node.altText}
                                        className={styles.image}
                                    />
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                </div>
            </div>
        </Container>
    );
};

export default ProductImageSlider;
