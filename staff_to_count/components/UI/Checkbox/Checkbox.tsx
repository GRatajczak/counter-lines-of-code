import React from "react";
import styles from "./Checkbox.module.scss";

const Checkbox = ({ children, id, errorMessage, error, ...props }: any, ref: any) => {
    return (
        <div className={styles.checkbox}>
            <input {...props} ref={ref} name={id} id={id} type="checkbox" />
            <label htmlFor={id}>
                <div>
                    {children}
                    {error && <div className={styles.errorMessage}>{errorMessage}</div>}
                </div>
            </label>
        </div>
    );
};
export default React.forwardRef(Checkbox);
