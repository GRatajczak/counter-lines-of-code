type Question = {
    answer: string;
    title: string;
};

export interface IProps {
    questions: Question[];
    black?: boolean;
    biggerMaxWidth?: boolean;
}

export interface DropdownPros {
    title: string;
    answer: string;
}
