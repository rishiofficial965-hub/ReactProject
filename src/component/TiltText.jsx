import React from "react";

const TiltText = (p) => {
  return (
   
        <div id="tiltDiv" ref={p.abc} className="mt-60 max-w-fit">
          <h1 className="leading-[4vw] text-[4.3vw] uppercase font-[anzo2] ml-[5px]">
            I am <span className="text-black">DARK MODE</span>
            <span>™</span>
          </h1>
          <h1 className="leading-[6vw] text-[8vw] font-[anzo2]">DESIGNER</h1>
          <h1 className="leading-[4vw] text-[4.3vw] uppercase font-[anzo2] ml-[5px]">
            To Hire
          </h1>
        </div>
  );
};

export default TiltText;
