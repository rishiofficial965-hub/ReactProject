import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React from "react";
import StartupLogo from "./StartupLogo";


const Page2 = () => {
  gsap.registerPlugin(ScrollTrigger)
  
  useGSAP(() => {
    gsap.from("#pa div", {
      rotationX: -80,
      duration: 2,
      stagger:1,
      opacity:0,
      scrollTrigger:{
        trigger:'#pa',
        scroller:'body',
        start:'top 50%',
        stagger:1,
        scrub:true
      }
      
    });
  });

  return (
    <div id="pa"  className=" bg-white text-center text-black pb-10">
      <h3 className="text-gray-500 text-xl font-[anzo3]">
        © anzo.studio 2024 | designed and developed
      </h3>
      <div>
        <h1
          
          className=" text-[40vw] text-black font-[anzo1] leading-[33vw] mt-40"
        >
          IMPACTFUL
        </h1>
      </div>
      <div>
        <h1 className="text-[40vw] text-black font-[anzo1] leading-[33vw]">
          DESIGN
        </h1>
      </div>
      <div>
        <h1 className="text-[40vw] text-black font-[anzo1] leading-[33vw]">
          IS THE
        </h1>
      </div>
      <div>
        <h1 className="text-[40vw] text-black font-[anzo1] leading-[33vw]">
          DESIGN
        </h1>
      </div>
      <div>
        <h1 className="text-[40vw] text-black font-[anzo1] leading-[33vw]">
          THAT
        </h1>
      </div>
      <div>
        <h1 className="text-[40vw] text-black font-[anzo1] leading-[33vw]">
          WORKS
        </h1>
      </div>
       <StartupLogo />
       
    </div>
   
  );
};

export default Page2;
