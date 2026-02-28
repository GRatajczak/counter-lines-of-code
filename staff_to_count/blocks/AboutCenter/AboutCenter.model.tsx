type Image = { image: { altText: string; sourceUrl: string; width: string | number; height: string | number } };

export interface IProps {
    title: string;
    content: string;
    images: Image[];
}
