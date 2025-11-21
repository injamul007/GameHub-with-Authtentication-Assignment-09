import React, { use, useState } from "react";
import MyContainer from "../components/MyContainer";
import { Link, useLocation, useNavigate } from "react-router";
import { FaEye } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("")
  const location = useLocation();
  const navigate = useNavigate();

  const { loginUserFunc, setUser, googleSignInFunc, setLoading } = use(AuthContext);


  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    loginUserFunc(email, password)
      .then((result) => {
        const userData = result.user;
        setLoading(false)
        setUser(userData);
        toast.success("Login Successful");
        e.target.reset();
        navigate(`${location.state? location.state : "/"}`);
      })
      .catch((error) => {
        if (error.code === "auth/invalid-credential") {
          toast.error("Invalid credential. Please try again.");
        } else if (error.code === "auth/email-already-in-use") {
          toast.error(
            "This email is already registered. Try logging in instead."
          );
        } else if (error.code === "auth/weak-password") {
          toast.error("Password must be at least 6 characters long.");
        } else if (error.code === "auth/user-not-found") {
          toast.error("No account found with this email.");
        } else if (error.code === "auth/wrong-password") {
          toast.error("Incorrect password. Please try again.");
        } else if (error.code === "auth/invalid-email") {
          toast.error("Invalid email format. Please check your email.");
        } else if (error.code === "auth/missing-email") {
          toast.error("Email is required. Please enter your email.");
        } else if (error.code === "auth/missing-password") {
          toast.error("Password is required. Please enter your password.");
        } else if (error.code === "auth/too-many-requests") {
          toast.error("Too many login attempts. Please try again later.");
        } else if (error.code === "auth/user-disabled") {
          toast.error("This account has been disabled. Contact support.");
        } else if (error.code === "auth/operation-not-allowed") {
          toast.error("Email/password accounts are not enabled.");
        } else if (error.code === "auth/popup-closed-by-user") {
          toast.error("Popup closed before completing sign-in.");
        } else if (error.code === "auth/cancelled-popup-request") {
          toast.error("Sign-in popup was closed or canceled.");
        } else if (
          error.code === "auth/account-exists-with-different-credential"
        ) {
          toast.error(
            "An account already exists with the same email but different sign-in method."
          );
        } else if (error.code === "auth/invalid-verification-code") {
          toast.error("Invalid verification code. Please try again.");
        } else if (error.code === "auth/invalid-verification-id") {
          toast.error("Invalid verification ID. Please try again.");
        } else if (error.code === "auth/network-request-failed") {
          toast.error("Network error. Please check your internet connection.");
        } else if (error.code === "auth/requires-recent-login") {
          toast.error("Please log in again to complete this action.");
        } else if (error.code === "auth/credential-already-in-use") {
          toast.error("This credential is already linked to another user.");
        } else if (error.code === "auth/invalid-action-code") {
          toast.error("The action code is invalid or expired.");
        } else {
          toast.error("Something went wrong. Please try again.");
        }
      });
  };


  const handleForgetPassword = () => {
    navigate("/forget-password", {state: {email}});
  }


  const handleGoogleSignin = () => {
    googleSignInFunc()
      .then((result) => {
        const userData = result.user;
        setLoading(false)
        setUser(userData);
        toast.success("Google Login Successful");
        navigate(`${location.state? location.state : "/"}`);
      })
      .catch((error) => {
        if (error.code === "auth/invalid-credential") {
          toast.error("Invalid credential. Please try again.");
        } else if (error.code === "auth/email-already-in-use") {
          toast.error(
            "This email is already registered. Try logging in instead."
          );
        } else if (error.code === "auth/weak-password") {
          toast.error("Password must be at least 6 characters long.");
        } else if (error.code === "auth/user-not-found") {
          toast.error("No account found with this email.");
        } else if (error.code === "auth/wrong-password") {
          toast.error("Incorrect password. Please try again.");
        } else if (error.code === "auth/invalid-email") {
          toast.error("Invalid email format. Please check your email.");
        } else if (error.code === "auth/missing-email") {
          toast.error("Email is required. Please enter your email.");
        } else if (error.code === "auth/missing-password") {
          toast.error("Password is required. Please enter your password.");
        } else if (error.code === "auth/too-many-requests") {
          toast.error("Too many login attempts. Please try again later.");
        } else if (error.code === "auth/user-disabled") {
          toast.error("This account has been disabled. Contact support.");
        } else if (error.code === "auth/operation-not-allowed") {
          toast.error("Email/password accounts are not enabled.");
        } else if (error.code === "auth/popup-closed-by-user") {
          toast.error("Popup closed before completing sign-in.");
        } else if (error.code === "auth/cancelled-popup-request") {
          toast.error("Sign-in popup was closed or canceled.");
        } else if (
          error.code === "auth/account-exists-with-different-credential"
        ) {
          toast.error(
            "An account already exists with the same email but different sign-in method."
          );
        } else if (error.code === "auth/invalid-verification-code") {
          toast.error("Invalid verification code. Please try again.");
        } else if (error.code === "auth/invalid-verification-id") {
          toast.error("Invalid verification ID. Please try again.");
        } else if (error.code === "auth/network-request-failed") {
          toast.error("Network error. Please check your internet connection.");
        } else if (error.code === "auth/requires-recent-login") {
          toast.error("Please log in again to complete this action.");
        } else if (error.code === "auth/credential-already-in-use") {
          toast.error("This credential is already linked to another user.");
        } else if (error.code === "auth/invalid-action-code") {
          toast.error("The action code is invalid or expired.");
        } else {
          toast.error("Something went wrong. Please try again.");
        }
      });
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
      <title>GameHub || Login</title>
      <MyContainer>
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-10 p-4 lg:p-6 text-white">
          <div className="w-full max-w-md backdrop-blur-lg bg-linear-to-r from-[#000000] to-[#434343] shadow-2xl rounded-2xl p-8">
            
              <form onSubmit={handleLogin} className="space-y-5">
                <h2 className="text-3xl mb-2 text-center bg-linear-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent font-bold">
                  Login Now!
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

                <div className="relative">
                  <label className="block text-sm mb-1">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Your Password"
                    className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-9 cursor-pointer z-50"
                  >
                    {showPassword ? <FaEye /> : <IoEyeOff />}
                  </span>
                </div>

                  {/* forget password */}
                  <p><small
                  onClick={handleForgetPassword}
                  className="inline hover:underline cursor-pointer"
                  type="button">
                  Forget password?
                </small></p>

                <button type="submit" className="my-btn">
                  Login
                </button>

                {/* Divider */}
                <div className="flex items-center justify-center gap-2 my-1">
                  <div className="h-px w-16 bg-white/30"></div>
                  <span className="text-sm text-white/70">or continue</span>
                  <div className="h-px w-16 bg-white/30"></div>
                </div>

                {/* Google Signin */}
                <button
                  onClick={handleGoogleSignin}
                  type="button"
                  className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-600 hover:text-white transition-colors cursor-pointer"
                >
                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt="google"
                    className="w-5 h-5"
                  />
                  Sign in with Google
                </button>
                <p className="text-center text-sm text-white/80 mt-3">
                  Don’t have an account?{" "}
                  <Link
                    to="/register"
                    className="text-pink-300 hover:text-white underline"
                  >
                    Register
                  </Link>
                </p>
              </form>
          </div>
        </div>
      </MyContainer>
    </div>
  );
};

export default Login;
