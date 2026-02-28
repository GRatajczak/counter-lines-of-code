/* eslint-disable @next/next/no-img-element */
import Container from "@/components/Global/Container";
import React from "react";
import { IProps } from "./Price.model";
import border from "assets/border.png";
import Heading from "@/components/UI/Heading/Heading";
import styles from "./Price.module.scss";

const Price: React.FC<IProps> = ({ title, subtitle, prices }) => {
    return (
        <div className={styles.priceContainer}>
            <Container noMarginBottom narrow className={styles.section}>
                <>
                    <img src={border.src} className={styles.priceBorderTop} alt="border image" />
                    <img src={border.src} className={styles.priceBorderBottom} alt="border image" />
                    <div className={styles.wrapper}>
                        <div>
                            <Heading as={"h2"} color="white" size="48">
                                {title}
                            </Heading>
                            <p className={styles.subtitle}>{subtitle}</p>
                        </div>
                        <div className={styles.priceWrapper}>
                            {prices.map((price: any, index: number) => {
                                return (
                                    <div key={index} className={styles.prices}>
                                        <Heading as={"h3"} color="white" size="30">
                                            {price.price.pricetitle}
                                        </Heading>
                                        <p>{price.price.subtitle}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </>
            </Container>
        </div>
    );
};

export default Price;
