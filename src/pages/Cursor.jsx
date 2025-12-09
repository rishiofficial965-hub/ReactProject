import React, { useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useGSAP(() => {
    gsap.to("#cursor", {
      x: position.x,
      y: position.y,
      duration: 1,
      ease: "back.out",
    });
  }, [position]);
  


  return (
    <div
      className="h-[2vw] w-[2vw] rounded-full z-40 fixed border-8 border-black opacity-50 shadow-md shadow-black"
      id="cursor"
    >
        <div id="inner" className=" bg-black h-[1vw] w-[1vw] fixed rounded-full z-40 "></div>
    </div>
  );
};

export default Cursor;
