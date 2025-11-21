import React, { use, useState } from "react";
import MyContainer from "../components/MyContainer";
import { Link, Navigate } from "react-router";
import { FaEye } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);

  const { createUserFunc, updateProfileFunc, user, setUser, googleSignInFunc,setLoading } = use(AuthContext);

  if(user) {
    return  <Navigate to={'/'}></Navigate>
  }

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const displayName = form.name.value;
    const photoURL = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+{}:;<>,.?~|/-]).{6,}$/;

    if (!passwordPattern.test(password)) {
      toast.error(
        "Password must be at least 6 characters long, include one uppercase letter, one lowercase letter, and one special character."
      );
      return;
    }

    createUserFunc(email, password)
      .then((result) => {
        const userData = result.user;
        updateProfileFunc(displayName, photoURL)
          .then(() => {
            setLoading(false)
            setUser(userData)
            toast.success("Register Successfully");
            e.target.reset();
          })
          .catch((error) => {
            toast.error(error.message);
          });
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


  const handleGoogleSignin = () => {
      googleSignInFunc()
        .then((result) => {
          const userData = result.user;
          setLoading(false)
          setUser(userData);
          toast.success("Google Login Successful");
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
    <div className="flex items-center justify-center">
      <title>GameHub || Register</title>
      <MyContainer>
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-10 p-6 lg:p-10 text-white">
          <div className="w-full max-w-md backdrop-blur-lg bg-linear-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] shadow-2xl rounded-2xl p-8">

            <form onSubmit={handleRegister} className="space-y-3">
              <h2 className="text-3xl mb-2 text-center bg-linear-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent font-bold">
                Register Here!
              </h2>
              <div>
                <label className="block text-sm mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">PhotoURL</label>
                <input
                  type="photo"
                  name="photo"
                  placeholder="Your PhotoURL"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div className="relative">
                <label className="block text-sm mb-1">Password</label>
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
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
              <button type="submit" className="my-btn">
                Register
              </button>

              {/* Divider */}
              <div className="flex items-center justify-center gap-2 my-2">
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
                Sign up with Google
              </button>
              <p className="text-center text-sm text-white/80 mt-3">
                Already have an account?{" "}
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

export default Register;
