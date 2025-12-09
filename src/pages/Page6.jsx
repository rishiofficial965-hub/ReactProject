import React from "react";

const Page6 = () => {
  return (
    <div className="h-screen bg-white p-7 relative">
      <div className="shadow-xl p-10 shadow-gray-700 h-full w-full bg-cover bg-no-repeat rounded-[50px] bg-black">
        <video
          autoPlay
          loop
          muted
          className="h-full w-full object-cover rounded-[50px]"
          src="src\assets\file.mp4"
        ></video>
      </div>
      <h1 className="text-white absolute bottom-0 left-60 text-[30vw] font-[anzo1] ">
          ABOUT US..
        </h1>
    </div>
  );
};

export default Page6;
