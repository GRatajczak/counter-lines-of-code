/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import React from "react";
import { IProps } from "./Product.model";
import styles from "./Product.module.scss";
import cs from "classnames";

const Product: React.FC<IProps> = ({ image, name, price, slug }) => {
    return (
        <div className={cs(styles.product, "smallproduct")}>
            <Link href={`/produkt/${slug}`}>
                <a>
                    <div className={styles.imageWrapper}>
                        <img className={styles.image} src={image?.sourceUrl} alt={image?.altText} />
                    </div>

                    <div>
                        <p className={styles.name}>{name}</p>
                        <div className={styles.price}>{price}</div>
                    </div>
                </a>
            </Link>
        </div>
    );
};
export default Product;
