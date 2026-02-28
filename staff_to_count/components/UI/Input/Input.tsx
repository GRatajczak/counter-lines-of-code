import React, { useEffect, useState } from "react";
import styles from "./Input.module.scss";
import cs from "classnames";

const Input = (
    {
        type = "text",
        label,
        name,
        error,
        errorMessage,
        asTextArea,
        noMarginBottom,
        active,
        ...props
    }: any,
    ref: any
) => {
    const [input, setInput] = useState("");
    const [isActivated, setIsActivated] = useState(false);

    useEffect(() => {
        if (input.length > 0) {
            setIsActivated(true);
        } else {
            setIsActivated(false);
        }
    }, [input]);

    return (
        <div
            className={cs(
                styles.wrapper,
                noMarginBottom ? styles.noMarginBottom : "",
                error ? styles.error : ""
            )}
        >
            {!asTextArea ? (
                <input
                    type={type}
                    className={cs(styles.input, isActivated || active ? styles.activeInput : "")}
                    {...props}
                    id={name}
                    onInput={(e: any) => setInput(e.target.value)}
                    name={name}
                    ref={ref}
                    placeholder={""}
                />
            ) : (
                <textarea
                    className={cs(styles.textarea, isActivated || active ? styles.activeInput : "")}
                    {...props}
                    id={name}
                    onInput={(e: any) => setInput(e.target.value)}
                    name={name}
                    ref={ref}
                    placeholder={""}
                />
            )}

            <label className={styles.label} htmlFor={name}>
                {label}
            </label>
            {error && <div className={styles.errorMessage}>{errorMessage}</div>}
        </div>
    );
};

export default React.forwardRef(Input);
