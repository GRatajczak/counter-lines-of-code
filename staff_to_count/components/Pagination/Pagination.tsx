import Pagination from "@etchteam/next-pagination";
import { useState } from "react";
import paginationStyles from "./Pagination.module.scss";

const PaginationComponent = () => {
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [data, setData] = useState([]);

    return <Pagination total={10} sizes={[5]} theme={paginationStyles} />;
};

export default PaginationComponent;
