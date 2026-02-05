import React from "react";
import type { HeaderInterFace } from "../typescript/interface/blog.interface";
import { ArrowDownNarrowWide, ArrowUpNarrowWide, Signpost } from "lucide-react";


const Header:React.FC<HeaderInterFace> = ({ handleInput, handleCategory, handleAsc, handleDesc }) => {
  return (
    <>
      <div className="flex flex-col gap-6 md:flex-row  items-center md:ml-[250px] md:gap-4  pt-16 ">
        <h1 className="text-2xl font-bold text-sky-600 flex items-center gap-2"><Signpost className="size-7 font-bold" /> BlogPosts</h1>
        <input
          type="text"
          placeholder="search posts here..."
          id="post"
          name="post"
          onChange={handleInput}
          className="border-2 border-gray-300 w-[300px] px-2 py-2 rounded-md outline-none "
        />
        <select name="category" id="category" onChange={handleCategory} className="border-2 border-gray-300 w-[300px] px-2 py-2 rounded-md outline-none">
          <option value="">All</option>
          <option value="Reading Habits">Reading Habits</option>
          <option value="Fiction">Fiction</option>
          <option value="Self-Help">Self-Help</option>
          <option value="Beginner Reads">Beginner Reads</option>
          <option value="Classics">Classics</option>
          <option value="Personal Development">Personal Development</option>
          <option value="Book Comparison">Book Comparison</option>
          <option value="Book Guide">Book Guide</option>
          <option value="Student Life">Student Life</option>
        </select>
        <div className="flex gap-4">
          <button
            onClick={handleAsc}
            className="bg-blue-500 text-white rounded-md px-4 py-1 w-[100px] flex gap-1 hover:bg-blue-400"
          >
            <ArrowUpNarrowWide />
            asc
          </button>
          <button
            onClick={handleDesc}
            className="bg-purple-500 text-white rounded-md px-4 py-1 w-[100px] flex gap-1 hover:bg-purple-400"
          >
            <ArrowDownNarrowWide />
            desc
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;
