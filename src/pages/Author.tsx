import { NavLink, useNavigate, useParams } from "react-router-dom";
import { blog } from "../services/json/blog";
import { ArrowLeft, ArrowRight, Smile} from "lucide-react";

const Author = () => {
  const blogData = blog;
  const { authorId } = useParams();
  console.log(authorId);
  const filteredAuthor = blogData.filter(
    (item) => item.author.authorId === Number(authorId),
  );
  console.log(filteredAuthor);
  const authorName = filteredAuthor[0].author.authorName
  const navigate = useNavigate()

  return (
    <>
      <div className="mt-[100px] mb-[100px] ">
        <div className="ml-[70px] md:ml-[580px]  flex items-center">
          <h1 className="text-blue-700 text-xl font-bold md:text-2xl flex gap-2 items-center justify-center" >All Posts by {authorName}<Smile /></h1></div>
        <div className="flex flex-col items-center justify-center   gap-4 mt-9">
                <button onClick={()=> navigate(-1)} className="flex items-center gap-2 text-blue-500 text-xl font-bold mb-2" ><ArrowLeft />Go Back</button>

          
          {filteredAuthor.map((item) => (
              <div className="shadow-md hover:shadow-xl md:w-[500px] w-[350px] p-4 border-2 border-sky-100 rounded-md shadow-sky-100">
              <h1 className="font-bold text-xl text-sky-900">{item.title}</h1>
              <p className="mt-2">
                Written by <i>{item.author.authorName}</i>{" "}
              </p>
              <NavLink
                to={`/blog/${item.id}`}
                className="text-blue-500 flex gap-1"
              >
                Read <ArrowRight />{" "}
              </NavLink>
            </div>
            
            
          ))}
        </div>
      </div>
    </>
  );
};

export default Author;
