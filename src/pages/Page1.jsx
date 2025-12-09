import React, { useRef, useState } from "react";
import TiltText from "../component/TiltText";
import Page1Bottom from "../component/Page1Bottom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const ur =
  "https://static.wixstatic.com/media/f1c650_678c0ceab5194893872c60fa3be4bcdc~mv2.jpg/v1/fill/w_1867,h_913,fp_0.69_0.64,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ANZO.jpg";

const page1 = () => {
  const tiltRef = useRef(null);
  const [xval, setxval] = useState(0);
  const [yval, setyval] = useState(0);

  const mouseMoving = (e) => {
    const rect = tiltRef.current.getBoundingClientRect();
    const nextX = (e.clientX - rect.x - rect.width / 2) / 20;
    const nextY = -(e.clientY - rect.y - rect.height / 2) / 20;
    setxval(nextX);
    setyval(nextY);
  };

  useGSAP(() => {
    gsap.to(tiltRef.current, {
      transform: `rotateX(${yval}deg) rotateY(${xval}deg)`,
      duration: 1,
       ease:"none"
    });
  }, [xval, yval]);

  return (
    <div
      onMouseMove={(e) => {
        mouseMoving(e);
      }}
      className=" h-screen p-7 bg-white"
    >
      <div
        id="page1-in"
        className=" shadow-xl p-20 shadow-gray-700  h-full w-full bg-cover bg-no-repeat rounded-[50px]"
        style={{ backgroundImage: `url(${ur})` }}
      >
        <img
          className="h-[70px]"
          src="https://static.wixstatic.com/media/f1c650_e7181873180d410ba6848efd4e8cc5ef~mv2.png/v1/fill/w_66,h_53,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/LOGO%20WHITE_edited.png"
          alt=""
        />
         <TiltText abc={tiltRef}></TiltText>
        <Page1Bottom />
      </div>
    </div>
  );
};

export default page1;
