import { NavLink, useParams } from "react-router-dom";
import { blog } from "../services/json/blog";
import { ArrowLeft, User } from "lucide-react";

const Blog = () => {
  const { id } = useParams();
  const blogData = blog.filter((item) => item.id === Number(id));
  console.log(blogData);
  

  return (
    <>
    
    <div className="flex flex-col  items-center mt-20 mb-20">
      <NavLink to={"/"} className="flex items-center gap-2 text-blue-500 ml-[-250px] md:ml-[-900px] font-bold mb-2"><ArrowLeft />Go Back</NavLink>
      
      {blogData.map((data) => (
        <div className=" shadow-md md:w-[1000px] w-[350px] p-4 border-2 border-sky-100 rounded-md shadow-sky-100 hover:shadow-xl">
        <h1 className="font-bold text-2xl text-sky-900">{data.title}</h1>
        <p className="mt-2">{data.description}</p>
        
        <p className="font-bold ">
          Category: <span > {data.category}</span>
        </p>

        <NavLink to={`/author/${data.author.authorId}`} className="mt-2 text-blue-500 flex items-center">
         <User /> <i>{data.author?.authorName}</i>
        </NavLink>
        </div>
      ))}
    </div>
      
    </>
  );
};

export default Blog;
