import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Wrapper from "../components/Wrapper";
import Blog from "../pages/Blog";
import Author from "../pages/Author";
import Error from "../components/Error";

const routes = createBrowserRouter([
    {
        path: "/",
        element: <Wrapper />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "blog/:id",
                element: <Blog />
            },
            {
                path: "author/:authorId",
                element: <Author />
            }
        ]
    },

    {
        path: "*",
        element: <Error />
    }
    
])

export default routes