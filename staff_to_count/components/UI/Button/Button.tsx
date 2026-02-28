import React from "react";
import { IProps } from "./Button.model";
import cs from "classnames";
import styles from "./Button.module.scss";
import Link from "next/link";

const Button: React.FC<IProps> = ({
    white,
    smallPadding,
    className,
    type = "button",
    onClick,
    asLink,
    children,
    disabled,
    href,
}) => {
    return asLink ? (
        <Link href={href ? href : ""}>
            <a
                className={cs(
                    white ? styles.white : "",
                    smallPadding ? styles.smallPadding : "",
                    styles.button,
                    className
                )}
            >
                <span>{children}</span>
            </a>
        </Link>
    ) : (
        <button
            disabled={disabled}
            type={type}
            className={cs(
                white ? styles.white : "",
                styles.button,
                className,
                smallPadding ? styles.smallPadding : "",
                disabled ? styles.disabled : ""
            )}
            onClick={onClick ? onClick : () => {}}
        >
            <span>{children}</span>
        </button>
    );
};

export default Button;
