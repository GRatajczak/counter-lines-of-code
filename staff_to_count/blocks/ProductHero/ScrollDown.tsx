import Link from "next/link";

const ScrollDown = ({ className }: any) => {
    return (
        <Link href={"#description"}>
            <svg
                className={className}
                width="31"
                height="58"
                viewBox="0 0 31 58"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <rect x="0.5" y="0.5" width="30" height="57" rx="15" stroke="white" />
                <path
                    d="M15.2929 42.7256C15.6834 43.1161 16.3166 43.1161 16.7071 42.7256L23.0711 36.3617C23.4616 35.9711 23.4616 35.338 23.0711 34.9474C22.6805 34.5569 22.0474 34.5569 21.6569 34.9474L16 40.6043L10.3431 34.9474C9.95262 34.5569 9.31946 34.5569 8.92893 34.9474C8.53841 35.338 8.53841 35.9711 8.92893 36.3617L15.2929 42.7256ZM15 15L15 42.0185H17L17 15H15Z"
                    fill="white"
                />
            </svg>
        </Link>
    );
};

export default ScrollDown;
