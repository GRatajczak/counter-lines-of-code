import Container from "@/components/Global/Container";
import React from "react";
import styles from "./Instagram.module.scss";
import InstagramIcon from "./InstagramIcon";
import Image from "next/image";
import cs from "classnames";
import { motion } from "framer-motion";

const Instagram = ({ options }: any) => {
    return (
        <Container>
            <div>
                <div className={styles.wrapper}>
                    <motion.div
                        drag
                        dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                        className={styles.image}
                    >
                        <Image
                            objectFit="cover"
                            src={options.instagramimages[0].image.sourceUrl}
                            alt={options.instagramimages[0].image.altText}
                            width={280}
                            height={280}
                        />
                    </motion.div>
                    <motion.div
                        drag
                        dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                        className={styles.image}
                    >
                        <Image
                            objectFit="cover"
                            src={options.instagramimages[1].image.sourceUrl}
                            alt={options.instagramimages[1].image.altText}
                            width={280}
                            height={280}
                        />
                    </motion.div>
                    <motion.div
                        drag
                        dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                        className={styles.image}
                    >
                        <Image
                            objectFit="cover"
                            src={options.instagramimages[2].image.sourceUrl}
                            alt={options.instagramimages[2].image.altText}
                            width={280}
                            height={280}
                        />
                    </motion.div>
                </div>
                <div className={styles.intagramWrapper}>
                    <a target="_blank" href={options.instagram} rel="noreferrer">
                        <h2>#LetkiWspin</h2>
                        <InstagramIcon />
                    </a>
                </div>
                <div className={cs(styles.wrapper, styles.reverse)}>
                    <motion.div
                        drag
                        dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                        className={styles.image}
                    >
                        <Image
                            objectFit="cover"
                            src={options.instagramimages[3].image.sourceUrl}
                            alt={options.instagramimages[3].image.altText}
                            width={280}
                            height={280}
                        />
                    </motion.div>
                    <motion.div
                        drag
                        dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                        className={styles.image}
                    >
                        <Image
                            objectFit="cover"
                            src={options.instagramimages[4].image.sourceUrl}
                            alt={options.instagramimages[4].image.altText}
                            width={280}
                            height={280}
                        />
                    </motion.div>
                    <motion.div
                        drag
                        dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                        className={styles.image}
                    >
                        <Image
                            objectFit="cover"
                            src={options.instagramimages[5].image.sourceUrl}
                            alt={options.instagramimages[5].image.altText}
                            width={280}
                            height={280}
                        />
                    </motion.div>
                </div>
            </div>
        </Container>
    );
};

export default Instagram;
