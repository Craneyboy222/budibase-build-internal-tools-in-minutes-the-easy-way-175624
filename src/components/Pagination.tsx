import React from 'react';
import { usePagination, DOTS } from '../hooks/usePagination';
import 'tailwindcss/tailwind.css';

interface PaginationProps {
  totalCount: number;
  pageSize: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
}

const Pagination: React.FC<PaginationProps> = ({
  totalCount,
  pageSize,
  currentPage,
  onPageChange,
  siblingCount = 1,
}) => {
  const paginationRange = usePagination({
    totalCount,
    pageSize,
    siblingCount,
    currentPage
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  let lastPage = paginationRange[paginationRange.length - 1];
  return (
    <ul className="flex list-none">
      <li>
        <button
          onClick={onPrevious}
          className="px-3 py-1 border rounded-l-md"
          aria-label="Previous page"
          disabled={currentPage === 1}
        >
          Previous
        </button>
      </li>
      {paginationRange.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return <li key={index} className="px-3 py-1">&hellip;</li>;
        }

        return (
          <li key={index}>
            <button
              onClick={() => onPageChange(pageNumber as number)}
              className={`px-3 py-1 border ${
                pageNumber === currentPage ? 'bg-blue-500 text-white' : ''
              }`}
              aria-current={pageNumber === currentPage ? 'page' : undefined}
            >
              {pageNumber}
            </button>
          </li>
        );
      })}
      <li>
        <button
          onClick={onNext}
          className="px-3 py-1 border rounded-r-md"
          aria-label="Next page"
          disabled={currentPage === lastPage}
        >
          Next
        </button>
      </li>
    </ul>
  );
};

export default Pagination;
