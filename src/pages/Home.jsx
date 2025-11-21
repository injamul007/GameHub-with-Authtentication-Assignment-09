// Home.jsx
import React from "react";
import Banner from "../components/Banner/Banner";
import Newsletter from "../components/NewsLetter/Newsletter";
import PopularGame from "../components/PopularGame.jsx/PopularGame";
import { motion } from "motion/react";

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <title>GameHub || Home</title>
      <Banner></Banner>
      <PopularGame></PopularGame>
      <Newsletter></Newsletter>
    </motion.div>
  );
};

export default Home;
