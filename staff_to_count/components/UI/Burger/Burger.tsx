import React from "react";
import cs from "classnames";
import styles from "./Burger.module.scss";
import { IProps } from "./Burger.model";

const Burger: React.FC<IProps> = ({ active, callback, className }) => {
    return (
        <div className={cs(styles.burger, active ? styles["burger--active"] : "", className)} onClick={callback}>
            <span></span>
            <span></span>
            <span></span>
        </div>
    );
};

export default Burger;
