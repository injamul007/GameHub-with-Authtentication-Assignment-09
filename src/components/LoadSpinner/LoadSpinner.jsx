import React from "react";
import { ClipLoader } from "react-spinners";

const LoadSpinner = () => {
  return (
    <div className="flex justify-center bg-transparent items-center py-16">
      <h2 className="lg:text-[50px] text-4xl font-bold flex items-center justify-center bg-linear-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
        L<ClipLoader color="orange" size={60}></ClipLoader>ading...
      </h2>
    </div>
  );
};

export default LoadSpinner;
