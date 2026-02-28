export interface IProps {
    className?: string;
    onClick?: any;
    asLink?: boolean;
    white?: boolean;
    disabled?: boolean;
    smallPadding?: boolean;
    children: JSX.Element;
    href?: string;
    type?: "button" | "submit" | "reset";
}
