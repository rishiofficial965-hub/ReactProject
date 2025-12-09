import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

const Page8 = () => {
  const tiltRef = useRef(null);

  useGSAP(() => {
    gsap.from(tiltRef.current, {
      y: 100,
      opacity:0,
      duration: 2,
      ease: "none",
      scrollTrigger:{
        trigger:a,
        scrub:true,
        start: "top 60%",
        end: "top 20%",
        
      }
    });
  });

  return (
    <div id="a" className="h-screen bg-white p-7 relative">
      <div className="shadow-xl shadow-gray-700 h-full w-full bg-cover bg-no-repeat rounded-[50px] bg-black overflow-hidden">
        <img
          className="h-full w-full object-cover"
          src="src\assets\ELEGANT.avif"
          alt=""
        />
      </div>

      <div
        ref={tiltRef}
        className="absolute top-40 left-28 flex flex-col justify-center items-center"
      >
        <h1 className="text-[12vw] font-[anzo1]">[ ELEGANT ]</h1>
        <h3 className="pl-10 text-[2vw] font-[anzo2]">
          REFINED | SOPHISTICATED | IMPACTFUL
        </h3>
        <p className="text-[1vw] text-center font-[anzo2]  text-gray-500">
          Elegance isn’t just style - it’s substance, the perfect balance of
          form and function.<br></br> The most influential brands don’t follow
          trends -<br></br> they define them through presence that feels both
          effortless and commanding.
        </p>
        <button className="border-2 font-[anzo2] bg-black text-[1vw] rounded-[25px] px-28 py-3 m-14 ">
          CASE STUDY
        </button>
      </div>
    </div>
  );
};

export default Page8;
