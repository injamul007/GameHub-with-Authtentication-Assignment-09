import React from "react";
import useGames from "../../hook/useGames";
import GameCard from "../gameCard/GameCard";
import { Link } from "react-router";
import MyContainer from "../MyContainer";
import LoadSpinner from "../LoadSpinner/LoadSpinner";
import { motion } from "motion/react";

const PopularGame = () => {
  const { games, loading } = useGames();

  const sortedGames = [...games].sort((a, b) => b.ratings - a.ratings);
  const topGames = sortedGames.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <h1 className="lg:text-4xl md:text-3xl text-2xl font-bold mt-18 text-gray-100 text-center">
        Popular Games
      </h1>
      <p className="text-center font-semibold text-gray-300 my-4">
        Dive Into the Hottest Games Dominating the Arena
      </p>

      {loading ? (
        <LoadSpinner></LoadSpinner>
      ) : (
        <MyContainer>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-6">
            {topGames.map((game) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
              <GameCard game={game}></GameCard>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center items-center">
            <Link to={"/games"}>
              <button
                className="btn btn-ghost bg-linear-to-r from-[#161515] to-[#434343] hover:bg-linear-to-r hover:from-[#bff1fa] hover:to-[#37797e]
             transition-all duration-300 text-white hover:text-orange-800"
              >
                Show All
              </button>
            </Link>
          </div>
        </MyContainer>
      )}
    </motion.div>
  );
};

export default PopularGame;
