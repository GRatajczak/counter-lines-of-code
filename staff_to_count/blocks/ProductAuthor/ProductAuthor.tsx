import React from "react";
import styles from "./ProductAuthor.module.scss";
import { IProps } from "./ProductAuthor.model";
import Container from "@/components/Global/Container";
import Heading from "@/components/UI/Heading/Heading";
import Image from "next/image";
import Content from "@/components/UI/Content";
const ProductAuthor: React.FC<IProps> = ({ author }) => {
    return (
        <Container narrow>
            <>
                <Heading size="30" as={"h3"} className={styles.headingAuthor}>
                    A kto zrobił takie cudo?
                </Heading>
                <div className={styles.wrapper}>
                    {author?.author?.featuredImage?.node?.sourceUrl && (
                        <Image
                            width={320}
                            height={400}
                            objectFit="cover"
                            style={{ borderRadius: "6px" }}
                            alt={author.author.featuredImage.node.altText}
                            src={author.author.featuredImage.node.sourceUrl}
                        />
                    )}
                    <div className={styles.contentWrapper}>
                        <h3 className={styles.authorName}>{author.author.title}</h3>
                        <Content content={author.author.content} className={styles.contentAuthor} />
                    </div>
                </div>
            </>
        </Container>
    );
};

export default ProductAuthor;
