import React from "react";
import { IProps } from "./Content.model";
import styles from "./Content.module.scss";
import cs from "classnames";

const Content: React.FC<IProps> = ({ content, className }) => {
    return (
        <div className={cs(className, styles.content)}>
            <div dangerouslySetInnerHTML={{ __html: content }}></div>
        </div>
    );
};

export default Content;
