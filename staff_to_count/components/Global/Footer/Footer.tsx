/* eslint-disable @next/next/no-img-element */
import React from "react";
import styles from "./Footer.module.scss";
import { IProps } from "./Footer.model";
import Link from "next/link";
import Container from "../Container";
import border from "assets/border.png";
import Facebook from "@/components/UI/Icons/Facebook";
import Instagram from "@/components/UI/Icons/Instagram";

const Footer: React.FC<IProps> = ({ links, options }) => {
    const year = new Date().getFullYear();
    return (
        <>
            <footer className={styles.footer}>
                <img src={border.src} alt="border" className={styles.border} />
                <Container noMarginBottom>
                    <div className={styles.wrapper}>
                        <div className={styles.leftContainer}>
                            {links.map((link, index) => {
                                return (
                                    <Link key={index} href={link.url}>
                                        <a className={styles.link}>{link.label}</a>
                                    </Link>
                                );
                            })}
                        </div>
                        <div className={styles.rightContainer}>
                            <a
                                target="_blank"
                                rel="noreferrer"
                                href={options.facebook}
                                className={styles.icon}
                            >
                                <Facebook />
                            </a>
                            <a
                                target="_blank"
                                rel="noreferrer"
                                href={options.instagram}
                                className={styles.icon}
                            >
                                <Instagram />
                            </a>
                        </div>
                    </div>
                </Container>
            </footer>
            <div className={styles.bottom}>
                <Container noMarginBottom>
                    <>© Letki wspin {year}</>
                </Container>
            </div>
        </>
    );
};

export default Footer;
