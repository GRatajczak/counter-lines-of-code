type Image = {
    sourceUrl: string;
    altText: string;
};
export interface IProps {
    firstparagraph: string;
    secondparagraph: string;
    link: string;
    firstimage: Image;
    secondimage: Image;
    thirdimage: Image;
}
