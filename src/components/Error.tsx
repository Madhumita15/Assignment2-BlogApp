import Lottie from "lottie-react";
import errorAnimation from "../assets/Lottie/Error 404.json";

const Error = () => {
  return (
    <>
      <div className="flex justify-center items-center ">
        <Lottie className="w-[400px] mt-40" animationData={errorAnimation} loop={true} />
      </div>
    </>
  );
};

export default Error;
