type Price = {
    pricetitle: string;
    subtitle: string;
};

export interface IProps {
    title: string;
    subtitle: string;
    prices: Price[];
}
