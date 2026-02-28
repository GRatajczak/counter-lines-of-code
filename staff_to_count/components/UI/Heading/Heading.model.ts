import { JSXElementConstructor } from "react";

export interface IProps {
    className?: string;
    as?: string | JSXElementConstructor<any>;
    children?: string | number | JSX.Element[] | JSX.Element;
    size?: "hero" | "56" | "48" | "36" | "30" | "24" | "26";
    mobileSize?: "38";
    style?: any;
    light?: boolean;
    regularWeight?: boolean;
    color?: "black" | "white";
    generalSans?: boolean;
}
