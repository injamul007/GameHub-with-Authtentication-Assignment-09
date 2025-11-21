import React, { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import useGames from "./../hook/useGames";
import GameCard from "./../components/gameCard/GameCard";
import LoadSpinner from "../components/LoadSpinner/LoadSpinner";
import MyContainer from "../components/MyContainer";
import GamesError from "./GamesError";
import { motion } from "motion/react";

const AllGames = () => {
  const { games, loading } = useGames();
  const [search, setSearch] = useState("");

  const searchTerm = search.trim().toLowerCase();

  const searchGameData = searchTerm
    ? games.filter((singleGame) =>
        singleGame.title.trim().toLowerCase().includes(searchTerm)
      )
    : games;

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <MyContainer>
        <div>
          <title>GameHub || Games</title>
          <h1 className="lg:text-4xl md:text-3xl text-2xl font-bold text-gray-200 text-center pt-12">
            All Popular Games
          </h1>
          <p className="text-center font-semibold text-gray-300 my-4">
            Dive Into the Hottest Games Dominating the Arena
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-5 flex justify-between items-center"
          >
            <h1 className="lg:text-2xl md:text-xl bg-linear-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent font-semibold underline">
              <span>({searchGameData.length})</span> Games Found
            </h1>

            <label className="input flex items-center lg:w-[25%] w-[40%] border-2 border-purple-400">
              <div>
                <IoSearchOutline className="w-4 text-gray-700" />
              </div>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="search"
                placeholder="Search Games"
                className="bg-transparent text-gray-600 placeholder-gray-600"
              />
            </label>
          </motion.div>

          {loading ? (
            <div className="mt-8 flex justify-center">
              <LoadSpinner></LoadSpinner>
            </div>
          ) : (
            <>
              {!loading && searchTerm && searchGameData.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <GamesError></GamesError>
                </motion.div>
              )}

              {searchGameData.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-8 mt-5"
                >
                  {searchGameData.map((singleGameData) => (
                    <motion.div
                      key={singleGameData.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      <GameCard game={singleGameData}></GameCard>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </>
          )}
        </div>
      </MyContainer>
    </motion.div>
  );
};

export default AllGames;
