import React,{ useContext } from "react";
import { MovieContext } from "../context/MovieContext";

const Pagination = () => {
  const { currentPage, totalPages, setCurrentPage } =
    useContext(MovieContext);

  return (
    <div>
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        Previous
      </button>

      <span> Page {currentPage} of {totalPages} </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
