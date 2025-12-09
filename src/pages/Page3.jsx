import React from "react";

const Page3 = () => {
  return (
    <div className="bg-white relative h-screen flex items-center justify-center">
      <img
        className="absolute h-[40vw] z-20 "
        src="src\assets\try.png"
        alt=""
      />
      <video
        autoPlay="true"
        loop
        muted
        className=" h-[30vw] w-[55vw] relative z-10"
        src="src\assets\textt.mp4"
      ></video>
      <div className="h-0.5 w-3/5 top-[45%] absolute z-0 bg-black"></div>
      <div className="h-0.5 w-4/5 top-[55%] absolute z-0 bg-black"></div>
      <div className="h-0.5 w-full top-[65%] absolute z-0 bg-black"></div>
    </div>
  );
};

export default Page3;
