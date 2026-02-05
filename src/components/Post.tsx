import { useNavigate } from "react-router-dom";
import type { PostInterface } from "../typescript/interface/blog.interface";
import { ArrowRight } from "lucide-react";

const Post:React.FC<PostInterface> = ({ blog }) => {
  const navigate = useNavigate();
  return (
    <>
      <div className=" shadow-md md:w-[1000px] w-[350px] p-4 border-2 border-sky-100 rounded-md shadow-sky-100 hover:shadow-xl">
        <h1 className="font-bold text-2xl text-sky-900">{blog.title}</h1>
        <p className="mt-2">{blog.description}</p>
        <p className="mt-2 ">
          Written by <i>{blog.author?.authorName}</i>
        </p>
        <p className="font-bold ">
          Category: <span > {blog.category}</span>
        </p>
        <button
        className="flex items-center mt-4 gap-1 text-blue-400"
          onClick={() => navigate(`/blog/${blog.id}`)}
          
        >
          View Details <ArrowRight className="size-5"/>
        </button>
      </div>
    </>
  );
};

export default Post;
