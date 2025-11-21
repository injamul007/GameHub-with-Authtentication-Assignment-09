import React from "react";
import useGames from "../hook/useGames";
import { useParams } from "react-router";
import MyContainer from "../components/MyContainer";
import LoadSpinner from "../components/LoadSpinner/LoadSpinner";

const GameDetails = () => {
  const { games, loading } = useGames();
  const { id } = useParams();

  const singleGameData = games.find((g) => g.id === id);

  if(loading) return <div className="bg-linear-to-r from-neutral-700 via-gray-500 to-stone-800"><LoadSpinner></LoadSpinner></div>

  const { coverPhoto, title, category, downloadLink, description, developer, ratings } =
    singleGameData || {};

  return (
    <div>
      <title>{`GameHub || GameDetails/${id}`}</title>
      <MyContainer className={'py-8'}>
        <div>
          <figure className="px-3 pt-3 h-100">
            <img src={coverPhoto} className="rounded-xl w-full h-full" />
          </figure>
          <div>
            <h2 className="text-center text-3xl text-gray-300 font-bold my-3">
              {title}
            </h2>
            <p className="text-center text-gray-400 px-4 my-3">{description}</p>
            <p className="text-center text-cyan-400 px-4 my-3">{downloadLink}</p>
            <div className="grid grid-cols-9 gap-6 mx-5 my-6">
              <button className="py-1 px-3 col-span-3 text-purple-400 bg-linear-to-l from-[#434343] to-[#161616] rounded-lg flex items-center justify-center gap-2">
                <p className="font-semibold"><span className="text-orange-600">Developer:</span> {developer}</p>
              </button>
              <button className="py-1 px-3 col-span-3 text-emerald-400 bg-linear-to-l from-[#434343] to-[#161616] rounded-lg flex items-center justify-center gap-2">
                <p className="font-semibold"><span className="text-orange-600">Category:</span> {category}</p>
              </button>
              <button className="py-1 px-3 col-span-3 font-semibold text-orange-400 bg-linear-to-r from-[#161515] to-[#434343] rounded-lg flex items-center justify-center lg:flex-row flex-col gap-2">
                <p className="text-orange-600">Rating:</p>
                {ratings}
              </button>
            </div>
          </div>
        </div>
      </MyContainer>
    </div>
  );
};

export default GameDetails;
