import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

const Page9 = () => {
  const tiltRef = useRef(null);

  useGSAP(() => {
    gsap.from(tiltRef.current, {
      y: 100,
      opacity: 0,
      duration: 2,
      ease: "none",
      scrollTrigger: {
        trigger: c,
        scrub: true,
       start: "top 60%",
        end: "top 20%",
      },
    });
  });
  return (
    <div id="c" className="h-screen bg-white p-7 relative">
      <div className="shadow-xl  shadow-gray-700 h-full w-full bg-cover overflow-hidden bg-no-repeat rounded-[50px] bg-black">
        <img
          className="h-full w-full object-cover"
          src="src\assets\MODERN.avif"
          alt=""
        />
      </div>

      <div
        ref={tiltRef}
        className="absolute top-40 left-28 flex flex-col justify-center items-center"
      >
        <h1 className="text-[12vw] font-[anzo1]">[ MODERN ]</h1>
        <h3 className="pl-10 text-[2vw] font-[anzo2]">
          DESIGNED FOR NOW | BUILD FOR FUTURE
        </h3>
        <p className="text-[1vw] text-center font-[anzo2]  text-gray-500">
          The digital world moves fast - your brand should move even faster.
          <br></br> True innovation isn’t about keeping up; it’s about setting
          the pace. <br></br>Design that feels effortless yet wields powerful
          influence.
        </p>
        <button className="border-2 font-[anzo2] bg-black text-[1vw] rounded-[25px] px-28 py-3 m-14 ">
          THE WORQ
        </button>
      </div>
    </div>
  );
};

export default Page9;
