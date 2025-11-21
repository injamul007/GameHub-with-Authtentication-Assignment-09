import React from "react";
import ratingIcon from "../../assets/Rating_icon.png";
import { Link } from "react-router";

const GameCard = ({ game }) => {
  const { id,coverPhoto, title, developer, ratings } = game;

  return (
    <Link to={`/game-details/${id}`}>
      <div className="card bg-linear-to-r from-[#000000] to-[#434343] shadow-sm hover:-translate-y-1.5 transition-all duration-200">
        <figure className="px-3 pt-3 h-80">
          <img src={coverPhoto} className="rounded-xl w-full h-full" />
        </figure>
        <div className="">
          <h2 className="text-center text-gray-300 font-bold my-3">{title}</h2>
          <div className="flex justify-between items-center mx-5 my-3">
            <button className="py-1 px-3 text-purple-400 bg-linear-to-l from-[#434343] to-[#161616] rounded-lg flex items-center gap-2">
              <p className="font-semibold">{developer}</p>
            </button>
            <button className="py-1 px-3 font-semibold text-orange-400 bg-linear-to-r from-[#161515] to-[#434343] rounded-lg flex items-center gap-2">
              <img src={ratingIcon} className="w-4" alt="rating_icon" />{" "}
              {ratings}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default GameCard;
