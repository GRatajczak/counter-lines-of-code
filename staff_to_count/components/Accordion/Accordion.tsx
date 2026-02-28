import React, { useState } from "react";
import { IProps, DropdownPros } from "./Accordion.model";
import styles from "./Accordion.module.scss";
import Arrow from "./Arrow";
import Content from "../UI/Content";
import cs from "classnames";

const Dropdown: React.FC<DropdownPros> = ({ title, answer }) => {
    const [show, setShow] = useState<boolean>(false);

    return (
        <div className={styles.singleAccordion}>
            <div className={styles.title} onClick={() => setShow(!show)}>
                {title}{" "}
                <button className={cs(styles.button, show ? styles.show : "")}>
                    <Arrow />
                </button>
            </div>
            <div className={cs(styles.content, show ? styles.show : "")}>
                <Content content={answer} />
            </div>
        </div>
    );
};

const Accordion: React.FC<IProps> = ({ questions, black, biggerMaxWidth }) => {
    return (
        <div
            className={cs(
                styles.accordion,
                biggerMaxWidth ? styles.biggerMaxWidth : "",
                black ? styles.black : ""
            )}
        >
            {questions?.map(({ question }: any, index: number) => {
                return <Dropdown key={index} title={question.title} answer={question.answer} />;
            })}
        </div>
    );
};
export default Accordion;
