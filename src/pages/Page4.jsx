import React from "react";

const Page4 = () => {
  return (
    <div className="h-screen bg-white p-7 relative">
      <div className="shadow-xl  shadow-gray-700  h-full w-full bg-cover bg-no-repeat rounded-[50px] bg-black">
        <video
          autoPlay
          loop
          muted
          className="h-full w-full object-cover rounded-[50px] "
          src="src\assets\pagee4.mp4"
        ></video>
        <h1 className="text-white leading-none absolute top-11 left-60 text-[18vw] font-[anzo1] ">
          WHAT <br></br>I DO
        </h1>
        <h3 className="text-white absolute bottom-44 text-[1.5vw] left-60 font-[anzo2]">
          I DESIGN AND DEVELOP
        </h3>
        <h3 className="text-gray-500 absolute bottom-32 text-[1.5vw] left-60 font-[anzo3]">
          MODERN IMPACTFUL AND LUXURIOUS
        </h3>
        <h3 className="text-white absolute bottom-20 text-[1.5vw] left-60 font-[anzo2]">
          websites that seamlessly bridge yours goals with needs of yours
          clients
        </h3>
      </div>
       <video
        autoPlay
        loop
        muted
        className="object-cover absolute top-28 right-20 h-[30vw] "
        src="src\assets\file.mp4"
      ></video>
    </div>
  );
};

export default Page4;
