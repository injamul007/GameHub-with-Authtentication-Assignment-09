import React from "react";
import { Link, useRouteError } from "react-router";
import pageNotFound from "../assets/error-404.png";

const ErrorPage = () => {
  const error = useRouteError();
  return (
    <>
    <title>GameHub || Error-404</title>
      <div className="flex flex-col justify-center items-center min-h-screen bg-linear-to-r from-neutral-800 via-gray-600 to-stone-800">
        <img className="lg:w-fit w-80" src={pageNotFound} alt="error_img" />
        <h1 className="text-center text-4xl font-bold">Oops, Page Not Found</h1>
        <p className="text-gray-400 my-3">
          The page you are looking for is not available.
        </p>
        <div className="pb-3 text-gray-300">{error.message}</div>
        <Link to={"/"}>
          <button
            className="btn bg-linear-to-r from-[#7B61FF] to-[#A874FF] text-white px-6 hover:shadow-[2px_4px_6px_rgba(78,77,77,0.5),-2px_-4px_6px_rgba(65,64,64,0.6)]
             hover:bg-linear-to-r hover:from-[#bff1fa] hover:to-[#37797e]
             transition-all duration-300"
          >
            Go Back!
          </button>
        </Link>
      </div>
    </>
  );
};

export default ErrorPage;
