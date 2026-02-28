import React from "react";
import { IProps } from "./HeadingAndText.model";
import styles from "./HeadingAndText.module.scss";
import Heading from "@/components/UI/Heading/Heading";
import Content from "@/components/UI/Content";
import cs from "classnames";

const HeadingAndText: React.FC<IProps> = ({ heading, content, className = {} }) => {
    return (
        <div className={cs(styles.headingAndText, className)}>
            <Heading size="48">{heading}</Heading>
            {content && <Content content={content} className={styles.content} />}
        </div>
    );
};

export default HeadingAndText;
