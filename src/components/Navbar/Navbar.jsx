import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="bg-amber-200 shadow-md fixed w-full z-1 top-0 left-0">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between item-center">
        <a href="#" className="font-sans font-semibold text-5xl mx-auto py-4">
          Twinkle toes
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
