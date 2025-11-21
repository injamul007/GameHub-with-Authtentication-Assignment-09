import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer/Footer';

const MainLayout = () => {
  return (
    <div className="bg-linear-to-r from-neutral-800 via-gray-600 to-stone-800">
      {/* Animated glow orbs */}
      <div className="absolute inset-0">
        <div className="absolute w-72 h-72 bg-cyan-300/10 rounded-full blur-xl bottom-10 right-10 animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-purple-400/10 rounded-full blur-xl top-10 left-10 animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-blue-100/10 rounded-full blur-xl bottom-10 left-10 animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-green-400/10 rounded-full blur-xl top-10 right-10 animate-pulse"></div>
      </div>
      <header>
        <Navbar></Navbar>
      </header>
      <main className='min-h-[calc(100vh-449px)]'>
        <Outlet></Outlet>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default MainLayout;