import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React from "react";


const Page5 = () => {
  gsap.registerPlugin(ScrollTrigger)
  
  useGSAP(() => {
    gsap.from("#pag div", {
      rotationX: -80,
      duration: 2,
      stagger:1,
      opacity:0,
      scrollTrigger:{
        trigger:'#pag',
        scroller:'body',
        start:'top 50%',
        stagger:1,
        scrub:true
      }
      
    });
  });

  return (
    <div id="pag"  className=" bg-white text-center text-black  pb-10">
      
      <div>
        <h1
          
          className=" text-[40vw] text-black font-[anzo1] leading-[33vw] pt-80 pb-20"
        >
          HELPING
        </h1>
      </div>
      <div>
        <h1 className="text-[40vw] text-black font-[anzo1] leading-[33vw]">
         MY
        </h1>
      </div>
      <div>
        <h1 className="text-[40vw] text-black font-[anzo1] leading-[33vw]">
        CLIENT
        </h1>
      </div>
      <div>
        <h1 className="text-[40vw] text-black font-[anzo1] leading-[33vw]">
         TO ACHIEVE
        </h1>
      </div>
      <div>
        <h1 className="text-[40vw] text-black font-[anzo1] leading-[33vw]">
          THEIR
        </h1>
      </div>
      <div>
        <h1 className="text-[40vw] text-black font-[anzo1] leading-[33vw]">
          DREAMS!
        </h1>
      </div>
       
    </div>
   
  );
};

export default Page5