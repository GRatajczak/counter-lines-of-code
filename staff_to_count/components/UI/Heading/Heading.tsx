import cn from "classnames";
import React from "react";
import styles from "./Heading.module.scss";
import { IProps } from "./Heading.model";

const Heading: React.FC<IProps> = ({
    className,
    size = "36",
    mobileSize,
    children,
    as = "h2",
    light = false,
    regularWeight = false,
    color,
    generalSans,
    ...rest
}) => {
    const rootClassName = cn(
        styles.root,
        {
            [styles["heading--hero"]]: size === "hero",
            [styles["heading--56"]]: size === "56",
            [styles["heading--48"]]: size === "48",
            [styles["heading--26"]]: size === "26",
            [styles["heading--36"]]: size === "36",
            [styles["heading--30"]]: size === "30",
            [styles["heading--24"]]: size === "24",
            [styles["heading--white"]]: color === "white",
        },
        className,
        styles.heading
    );

    const Component = as;

    return (
        <Component className={rootClassName} {...rest}>
            {children}
        </Component>
    );
};

export default Heading;
