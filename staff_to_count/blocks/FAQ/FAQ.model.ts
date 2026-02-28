type Image = {
    sourceUrl: string;
    altText: string;
};

type Question = {
    answer: string;
    title: string;
};

export interface IProps {
    noPadding?: boolean;
    backgroundimage: Image | null;
    questions: Question[];
    title: string;
    link?: string;
    biggerMaxWidth?: boolean;
    headingOnLeft?: boolean;
}
