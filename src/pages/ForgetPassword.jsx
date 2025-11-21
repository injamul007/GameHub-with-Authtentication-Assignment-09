import React, { useEffect, useState } from "react";
import MyContainer from "../components/MyContainer";
import { Link, useLocation } from "react-router";



const ForgetPassword = () => {
  const [email, setEmail] = useState("")
  const location = useLocation()

  useEffect(()=> {
    if(location.state?.email) {
      setEmail(location.state?.email)
    }
  },[location]);

  
  const handleResetBtn = (e) => {
    e.preventDefault();
    window.open("https://mail.google.com", "_blank");
  }


  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
      <title>GameHub || Forget Password</title>
      <MyContainer>
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-10 p-6 lg:p-10 text-white">
          <div className="w-full max-w-md backdrop-blur-lg bg-linear-to-r from-[#23074d] to-[#09597e] shadow-2xl rounded-2xl p-8">
            
            <form onSubmit={handleResetBtn} className="space-y-5">
              <h2 className="text-3xl mb-2 text-center bg-linear-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent font-bold">
                Reset Password!
              </h2>
              <div>
                <label className="block text-sm mb-1">Email</label>
                <input
                value={email}
                onChange={(e)=> setEmail(e.target.value)}
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <button type="submit" className="btn mt-3 w-full bg-cyan-300 hover:scale-105 transition-all duration-300 hover:bg-linear-to-r hover:from-cyan-400 hover:to-fuchsia-500 hover:text-black">
                Reset Password
              </button>

              <p className="text-center text-sm text-white/80 mt-2">
                Done Reset Password?{" "}
                <Link
                  to="/login"
                  className="text-pink-300 hover:text-white underline"
                >
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>
      </MyContainer>
    </div>
  );
};

export default ForgetPassword;
