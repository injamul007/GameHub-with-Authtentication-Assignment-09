import React from "react";
import gameNotFoundImg from "../assets/GameApp-Error.png";

const GamesError = () => {
  return (
    <>
      <div className="flex flex-col justify-center items-center min-h-screen">
        <img className="lg:w-fit w-80" src={gameNotFoundImg} alt="error_img" />
        <h1 className="text-center text-4xl font-bold">
          Oops, Games Not Found
        </h1>
        <p className="text-gray-300 my-3">
          The Game you are looking for is not available.
        </p>
      </div>
    </>
  );
};

export default GamesError;
