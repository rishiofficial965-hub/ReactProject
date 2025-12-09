import React from "react";
import "remixicon/fonts/remixicon.css";

const Header = () => {
  return (
    <div className="fixed w-full flex item-center justify-end z-10 py-28 px-20">
      <button className="bg-black px-10 py-3 rounded-full border-4 text-xl hover:bg-gray-500 z-30">
        HIRE ME
      </button>
      <i className="ri-more-2-line text-4xl px-6 py-3 z-30 hover:cursor-pointer"></i>
    </div>
  );
};

export default Header;
