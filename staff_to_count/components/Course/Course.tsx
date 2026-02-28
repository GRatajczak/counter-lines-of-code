/* eslint-disable @next/next/no-img-element */
import React from "react";
import { IProps } from "./Course.model";
import styles from "./Course.module.scss";
import Money from "./Money";
import Map from "./Map";
import People from "./People";
import Button from "../UI/Button";

const Course: React.FC<IProps> = ({ image, max, min, place, price, title, link }) => {
    return (
        <div className={styles.course}>
            <img className={styles.image} src={image?.sourceUrl} alt={image?.altText} />
            <div className={styles.border}></div>
            <div className={styles.background}></div>

            <h2>{title}</h2>
            <div>
                <div className={styles.flexWrapper}>
                    <div className={styles.innerWrapper}>
                        <People />
                        <p>
                            {min === null ? "0" : min}-{max}
                        </p>
                    </div>
                    <div className={styles.innerWrapper}>
                        <Map />
                        <p>{place}</p>
                    </div>
                    <div className={styles.innerWrapper}>
                        <Money />
                        <p>{price}</p>
                    </div>
                </div>
                <Button asLink href={link} className={styles.link}>
                    <>Zobacz więcej </>
                </Button>
            </div>
        </div>
    );
};

export default Course;
