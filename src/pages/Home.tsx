import { blog } from "../services/json/blog";
import { useEffect, useState, type ChangeEvent } from "react";
import type { BlogInterface } from "../typescript/interface/blog.interface";
import Pagination from "../components/Pagination";
import Post from "../components/Post";
import Header from "../components/Header";

const Home = () => {
  const [input, setInput] = useState<string>("");
  const [blogData, setBlogData] = useState<BlogInterface[]>([]);
  const [category, setCategory] = useState<string>("");
  const [sortOrder, setOrder] = useState<string>("");
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    let result = [...blog];

    if (input) {
      result = result.filter((item) =>
        item.title.toLowerCase().includes(input.toLowerCase()),
      );
    }

    if (category) {
      result = result.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase(),
      );
    }

    if (sortOrder === "asc") {
      result = result.sort((a, b) =>
        a.title.toLowerCase().localeCompare(b.title.toLowerCase()),
      );
    }

    if (sortOrder === "desc") {
      result = result.sort((a, b) =>
        b.title.toLowerCase().localeCompare(a.title.toLowerCase()),
      );
    }

    const limit = 4;

    const start = (page - 1) * limit;
    const end = start + limit;

    setBlogData(result.slice(start, end));
  }, [page, sortOrder, category, input]);

  const handleCategory = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setCategory(value);

    setPage(1);
  };

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleAsc = () => {
    setOrder("asc");
  };

  const handleDesc = () => {
    setOrder("desc");
  };

  return (
    <>
      <div className="mb-14">
        <Header
          handleCategory={handleCategory}
          handleInput={handleInput}
          handleAsc={handleAsc}
          handleDesc={handleDesc}
        />

        <div className="flex flex-col justify-center items-center mt-[50px] mb-[30px] gap-7 ">
          {blogData.map((blog) => (
            <Post blog={blog} key={blog.id} />
          ))}
        </div>

        {!category && <Pagination page={page} setPage={setPage} />}
      </div>
    </>
  );
};

export default Home;
