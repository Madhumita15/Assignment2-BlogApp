import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="shadow-xl p-4  flex justify-between md:justify-around md:gap-[700px] ">
        <NavLink to={"/"} className="font-bold text-2xl text-pink-400"><span className="text-3xl text-pink-600">B</span>logApp</NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-sky-600 font-bold underline text-xl" : "text-sky-400 font-semibold"
          }
          to={"/"}
        >
          Home
        </NavLink>
      </nav>
    </>
  );
};

export default Navbar;
