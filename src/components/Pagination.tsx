import type React from "react";
import type { PageInterface } from "../typescript/interface/blog.interface";

const Pagination: React.FC<PageInterface> = ({ page, setPage }) => {
  return (
    <>
      <div className={`flex gap-5 justify-center items-center pb-[40px] pt-10`}>
        <button
          className="bg-red-500 px-2 py-1 text-lg text-white rounded-md hover:bg-red-600 focus:ring-2 focus:outline-none focus:ring-red-300"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          prev
        </button>
        <h1 className="text-xl">{page}</h1>
        <button
          disabled={page === 5}
          className="bg-blue-500 text-lg px-2 py-1 rounded-md text-white hover:bg-blue-600 focus:ring-2 focus:outline-none focus:ring-blue-300"
          onClick={() => setPage(page + 1)}
        >
          next
        </button>
      </div>
    </>
  );
};

export default Pagination;
