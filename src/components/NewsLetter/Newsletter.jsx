import React, { useState } from "react";
import newsLetterImg from "../../assets/newsLetter.jpg";
import { toast } from "react-toastify";
import { motion } from "motion/react";

const Newsletter = () => {
  const [subscribe, setSubscribe] = useState(false);

  const dummyHandleFrom = (e) => {
    e.preventDefault();
    if (e.target.email.value.includes("@gmail.com")) {
      setSubscribe(!subscribe);
      toast.success("Subscribed Successfully");
      e.target.reset();
      setTimeout(() => {
        setSubscribe(false);
      }, 1000);
    }
  };

  return (
    <motion.div
      className="relative bg-cover bg-center object-cover object-fit lg:h-[350px] mt-16"
      style={{ backgroundImage: `url(${newsLetterImg})` }}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="relative container mx-auto px-6 lg:py-24 py-18 text-center text-white">
        <h2 className="lg:text-4xl text-2xl font-semibold mb-6">
          Subscribe for Epic Loot
        </h2>
        <form onSubmit={dummyHandleFrom} className="flex justify-center">
          <input
            type="email"
            name="email"
            placeholder="Write Email"
            required
            className="px-4 py-2 w-96 rounded-l-lg border-2 border-r-0 border-white focus:outline-none"
          />
          <button
            className="px-6 py-2 bg-orange-700 text-white rounded-r-lg
             hover:shadow-[2px_4px_6px_rgba(78,77,77,0.5),-2px_-4px_6px_rgba(65,64,64,0.6)]
             hover:bg-linear-to-r hover:from-[#bff1fa] hover:to-[#37797e]
             transition-all duration-300 cursor-pointer"
          >
            {subscribe ? "Subscribed" : "Subscribe"}
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default Newsletter;
