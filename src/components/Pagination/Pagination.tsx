import { useDispatch } from "react-redux";
import c from "./Pagination.module.css";

import { setPageCount } from "../../redux/slices/filterSlice";

import ReactPaginate from "react-paginate";

const Paginate = (ReactPaginate as any).default || ReactPaginate;

type Props = {
  totalPage: number;
};

export const Pagination = ({ totalPage }: Props) => {
  const dispatch = useDispatch();

  const onChangePage = (pageCount: number) => {
    dispatch(setPageCount(pageCount));
  };

  return (
    <Paginate
      className={c.root}
      pageCount={totalPage}
      onPageChange={(e: { selected: number }) => onChangePage(e.selected + 1)}
      previousLabel="<"
      nextLabel=">"
    />
  );
};
