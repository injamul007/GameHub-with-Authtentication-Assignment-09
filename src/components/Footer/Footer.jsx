import React from "react";
import footerLogo from "../../assets/gameHub_logo.webp";
import { Link } from "react-router";
import twitterLogo from "../../assets/twitter.png";
import facebookLogo from "../../assets/facebook.png";
import youtubeLogo from "../../assets/youtube.png";
import instagram from "../../assets/instagram.png";
import MyContainer from "../MyContainer";
import { motion } from "motion/react";

const Footer = () => {
  return (
    <motion.footer
      className="bg-linear-to-b from-[#091021] via-[#07101a] to-black text-slate-300"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <MyContainer>
        <div className="px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Link to={"/"} className="flex items-center">
                  <div className="w-10 h-10 rounded-md flex items-center justify-center mx-2">
                    <img src={footerLogo} alt="footerLogo" />
                  </div>
                  <span className="text-white text-lg font-semibold hover:text-cyan-400">
                    GameHub
                  </span>
                </Link>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                The ultimate gaming platform where legends are made. Join
                millions of players in the most immersive gaming experience.
              </p>
              <div className="flex items-center gap-4">
                <a aria-label="twitter" href="#" className="hover:opacity-90">
                  <img className="w-6" src={twitterLogo} alt="twitterLogo" />
                </a>
                <a aria-label="youtube" href="#" className="hover:opacity-90">
                  <img className="w-6" src={youtubeLogo} alt="YouTubeLogo" />
                </a>
                <a aria-label="Facebook" href="#" className="hover:opacity-90">
                  <img className="w-6" src={facebookLogo} alt="FaceBookLogo" />
                </a>
                <a aria-label="instagram" href="#" className="hover:opacity-90">
                  <img className="w-6" src={instagram} alt="InstagramLogo" />
                </a>
              </div>
            </div>

            <div className="lg:ml-30">
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white">Games</a></li>
                <li><a href="#" className="hover:text-white">Tournaments</a></li>
                <li><a href="#" className="hover:text-white">Leaderboards</a></li>
                <li><a href="#" className="hover:text-white">Download</a></li>
                <li><a href="#" className="hover:text-white">System Requirements</a></li>
              </ul>
            </div>

            <div className="lg:ml-20">
              <h3 className="text-white font-semibold mb-4">Community</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white">Discord Server</a></li>
                <li><a href="#" className="hover:text-white">Forums</a></li>
                <li><a href="#" className="hover:text-white">Reddit</a></li>
                <li><a href="#" className="hover:text-white">Facebook Group</a></li>
                <li><a href="#" className="hover:text-white">YouTube Channel</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-6 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © 2025 GameHub. All rights reserved. Made with{" "}
              <span aria-hidden>❤️</span> for gamers worldwide.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-white">Careers</a>
              <a href="#" className="text-slate-400 hover:text-white">Press Kit</a>
              <a href="#" className="text-slate-400 hover:text-white">Partnerships</a>
            </div>
          </div>
        </div>
      </MyContainer>
    </motion.footer>
  );
};

export default Footer;
