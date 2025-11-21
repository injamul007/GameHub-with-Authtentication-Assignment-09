import React, { useContext } from "react";
import MyContainer from "../components/MyContainer";
import { AuthContext } from "../context/AuthContext";
import profileIcon from "../assets/profile_icon_demo.png";
import { useNavigate } from "react-router";

const MyProfile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleUpdateProfile = () => {
    const profileInfo = {
    displayName: user?.displayName || "",
    photoURL: user?.photoURL || "",
    };

    navigate('/my-profile/update-profile', {state: {profileInfo}})
  };

  return (
    <MyContainer>
      <div>
        <title>GameHub || My Profile</title>
        <div className="min-h-[calc(100vh-64px)] flex justify-center items-center flex-col lg:flex-row lg:gap-16 gap-2 lg:py-0 py-4">
          <div className="text-center shadow-2xl p-4 bg-linear-to-r from-[#000000] to-[#434343] rounded-2xl lg:w-fit md:w-1/2 w-full">
            <img
              className="lg:w-40 lg:h-40 w-30 h-30 rounded-full mx-auto mb-2"
              src={user?.photoURL || profileIcon}
              alt="profileImage"
            />
            <h1 className="lg:text-3xl text-2xl text-gray-400 font-bold">
              {user?.displayName || "Hello Sir"}
            </h1>
            <p className="py-2 mb-2 text-gray-400">{user?.email || ""}</p>

            <button
              type="button"
              onClick={handleUpdateProfile}
              className="relative z-50 pointer-events-auto px-4 py-2 border rounded text-gray-200 bg-cyan-600 transition-all duration-300 hover:bg-linear-to-r hover:from-cyan-400 hover:to-fuchsia-500 hover:text-black cursor-pointer">
              Update Profile
            </button>
          </div>
        </div>
      </div>
    </MyContainer>
  );
};

export default MyProfile;
