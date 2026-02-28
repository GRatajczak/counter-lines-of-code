/* eslint-disable @next/next/no-img-element */
import Container from "@/components/Global/Container";
import React from "react";
import { IProps } from "./FAQ.model";
import Heading from "@/components/UI/Heading/Heading";
import styles from "./FAQ.module.scss";
import border from "assets/border.png";
import Button from "@/components/UI/Button";
import Accordion from "@/components/Accordion";
import cs from "classnames";

const FAQ: React.FC<IProps> = ({
    noPadding,
    backgroundimage,
    questions,
    title,
    link,
    biggerMaxWidth,
    headingOnLeft,
}) => {
    return (
        <div
            className={cs(
                styles.faq,
                noPadding ? styles.noPadding : "",
                !backgroundimage?.sourceUrl ? styles.faqBlack : ""
            )}
            style={{ backgroundImage: `url(${backgroundimage?.sourceUrl})` }}
        >
            {backgroundimage?.sourceUrl && (
                <>
                    <img src={border.src} className={styles.faqBorderTop} alt="border image" />
                    <img src={border.src} className={styles.faqBorderBottom} alt="border image" />
                    <div className={styles.background}></div>
                </>
            )}
            <Container noMarginBottom>
                <div className={styles.wrapper}>
                    <Heading
                        className={cs(styles.headingFAQ, headingOnLeft ? styles.headingLeft : "")}
                    >
                        {title}
                    </Heading>
                    <Accordion
                        biggerMaxWidth={biggerMaxWidth}
                        questions={questions}
                        black={!Boolean(backgroundimage?.sourceUrl)}
                    />
                    {link && (
                        <Button className={styles.buttonFAQ} asLink href={link}>
                            <>Zobacz więcej</>
                        </Button>
                    )}
                </div>
            </Container>
        </div>
    );
};

export default FAQ;
