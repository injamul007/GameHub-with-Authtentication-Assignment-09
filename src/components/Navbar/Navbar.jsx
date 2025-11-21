import React, { use } from "react";
import navLogo from "../../assets/gameHub_logo.webp";
import { Link, NavLink } from "react-router";
import "./navbar.css";
import MyContainer from "../MyContainer";
import { AuthContext } from "../../context/AuthContext";
import { ClockLoader } from "react-spinners";
import profileIcon from "../../assets/profile_icon_demo.png"
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, setUser, loading, logoutUserFunc } = use(AuthContext);

  const links = (
    <>
      <NavLink
        to={"/home"}
        className={"mr-5 text-[16px] text-green-400 hover:text-orange-300"}
      >
        <li>Home</li>
      </NavLink>
      <NavLink
        to={"/games"}
        className={"mr-5 text-[16px] text-green-400 hover:text-orange-300"}
      >
        <li>Games</li>
      </NavLink>
      <NavLink
        to={"/community"}
        className={"mr-5 text-[16px] text-green-400 hover:text-orange-300"}
      >
        <li>Community</li>
      </NavLink>

      {user ? (
        <NavLink
          to={"/my-profile"}
          className={"mr-5 text-[16px] text-green-400 hover:text-orange-300"}
        >
          <li>My Profile</li>
        </NavLink>
      ) : (
        <>
          <NavLink
            to={"/login"}
            className={"mr-5 text-[16px] text-green-400 hover:text-orange-300"}
          >
            <li>Login</li>
          </NavLink>
          <NavLink
            to={"/register"}
            className={"mr-5 text-[16px] text-green-400 hover:text-orange-300"}
          >
            <li>Register</li>
          </NavLink>
        </>
      )}
    </>
  );

  const handleLogout = () => {
    logoutUserFunc().then(()=>{
      toast.success('LogOut Successfully')
      setUser(null)
    }).catch(error => {
      toast.error(error.message)
    })
  }

  return (
    <div className="navbar shadow-lg bg-linear-to-r from-neutral-800 via-gray-700 to-stone-800">
      <MyContainer>
        <div className="flex justify-between items-center">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden text-purple-300 hover:bg-gray-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content text-center rounded-box z-50 mt-3 w-36 p-2 absolute shadow bg-gray-700"
              >
                {links}
              </ul>
            </div>
            <Link
              to={"/"}
              className="btn btn-ghost hover:border-gray-700 text-xl hover:bg-neutral-700"
            >
              <img className="lg:w-7 w-5" src={navLogo} alt="navLogo" />
              <span className="bg-linear-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent font-bold lg:text-xl text-[17px]">
                GameHub
              </span>
            </Link>
          </div>
          <div className="navbar-end hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{links}</ul>
          </div>

          {loading ? (
            <ClockLoader color="#06b6d4" size={36} />
          ) : user ? (
            <>
              <div className="flex items-center gap-3">
                <Link to={'/my-profile'}><img
                  src={`${user? user?.photoURL : profileIcon}`}
                  className="h-10 w-10 lg:ml-4 lg:mr-6 rounded-full"
                  alt="userImage"
                /></Link>
                <button
                onClick={handleLogout}
                  className="btn btn-outline text-gray-400 hover:shadow-[2px_4px_6px_rgba(78,77,77,0.5),-2px_-4px_6px_rgba(65,64,64,0.6)] transition-all duration-300 hover:bg-linear-to-r hover:from-cyan-400 hover:to-fuchsia-500 hover:text-black"
                >
                  LogOut
                </button>
              </div>
            </>
          ) : null}
        </div>
      </MyContainer>
    </div>
  );
};

export default Navbar;
