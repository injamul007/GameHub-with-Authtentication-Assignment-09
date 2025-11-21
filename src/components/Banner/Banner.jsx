import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import gameSliderImg1 from "../../assets/gameSlider1.png";
import gameSliderImg2 from "../../assets/gameSlider2.png";
import gameSliderImg3 from "../../assets/gameSlider3.png";
import gameSliderImg4 from "../../assets/gameSlider4.png";
import gameSliderImg5 from "../../assets/gameSlider5.png";
import MyContainer from "../MyContainer";

const images = [gameSliderImg1, gameSliderImg2, gameSliderImg3, gameSliderImg4, gameSliderImg5];

const Banner = () => {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);
  const interval = 3000;

  useEffect(() => {
    startTimer();
    return () => stopTimer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, interval);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  return (
    <MyContainer className={'pt-7'}>
      <div
        className="relative w-full mx-auto pt-6 overflow-hidden lg:h-[80vh] h-[40vh] rounded-2xl"
        onMouseEnter={stopTimer}
        onMouseLeave={startTimer}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={images[index]}
            src={images[index]}
            alt={`slide-${index}`}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: "0%" }}   
            exit={{ opacity: 0, x: "-100%" }}     
            transition={{ duration: 0.7, ease: "easeInOut" }}
          />
        </AnimatePresence>
      </div>
    </MyContainer>
  );
};

export default Banner;
