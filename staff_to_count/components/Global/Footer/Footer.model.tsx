type Link = {
    label: string;
    url: string;
};

type Options = {
    facebook: string;
    instagram: string;
    email: string;
    telefon: string;
};

export interface IProps {
    links: Link[];
    options: Options;
}
