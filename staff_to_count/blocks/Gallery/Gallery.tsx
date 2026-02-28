/* eslint-disable @next/next/no-img-element */
import Container from "@/components/Global/Container";
import React from "react";
import { IProps } from "./Gallery.model";
import styles from "./Gallery.module.scss";
import Masonry from "react-masonry-css";
import Image from "next/image";
import { motion } from "framer-motion";

export const Gallery: React.FC<IProps> = ({ images }) => {
    const breakpointColumnsObj = {
        default: 3,
        900: 2,
        500: 1,
    };
    return (
        <Container>
            <Masonry
                breakpointCols={breakpointColumnsObj}
                className={styles["my-masonry-grid"]}
                columnClassName="my-masonry-grid_column"
            >
                {images.map((image: any, index: number) => (
                    <motion.div
                        viewport={{ once: true }}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        key={index}
                    >
                        <div>
                            <Image
                                objectFit="cover"
                                height={image.image.mediaDetails.height * 1.5}
                                width={image.image.mediaDetails.width * 1.5}
                                src={image.image.sourceUrl}
                                alt={image.image.altText}
                            />
                        </div>
                    </motion.div>
                ))}
            </Masonry>
        </Container>
    );
};

export default Gallery;
