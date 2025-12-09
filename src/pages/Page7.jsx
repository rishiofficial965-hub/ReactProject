import React from "react";

const Page7 = () => {
  return (
    <>
    <div className="h-full p-7 relative bg-white shadow-xl  shadow-gray-700">
      <video
        autoPlay
        loop
        muted
        className="shadow-xl  shadow-gray-700  h-full w-full object-cover rounded-[50px] border-[10px] "
        src="src\assets\focus.mp4"
      ></video>
     <h1 className="text-[30vw]  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#ece1e169] font-[anzo1]">ENDING...?</h1>
    </div>
    </>
  );
};

export default Page7;
