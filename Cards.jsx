import { div } from "framer-motion/client";
import React from "react";

function Cards() {
  return (
    <div className="w-full h-screen bg-zinc-900  flex items-center gap-5 px-32 ">
      <div className="cardcontainer w-1/2 h-[70vh] ">
        <div className="card relative w-full h-full bg-[#443d43] rounded-lg flex items-center justify-center">
          <img
            className="w-32"
            src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg"
            alt=""
          />

          <button className="absolute border-[1px] border-[#cdea68] rounded-full text-[#CDEA68] px-5 py-1 left-10 bottom-10">
            &copy;2025
          </button>
        </div>
      </div>

      <div className="cardcontainer w-1/2 h-[70vh] flex gap-5">
        <div className="card relative flex items-center justify-center w-1/2 h-full bg-[#1d1a1c] rounded-lg">
          <img
            className="w-32"
            src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg"
            alt=""
          />

          <button className="absolute border-[1px] border-zinc-200 rounded-full text-zinc-200 px-5 py-1 left-10 bottom-10">
            RATING5.0 ON CLUTCH
          </button>
        </div>
        <div className="card relative flex items-center justify-center w-1/2 h-full bg-[#1d1a1c] rounded-lg">
          <img
            className="w-32"
            src="https://ochi.design/wp-content/uploads/2022/04/logo003.png"
            alt=""
          />

          <button className="absolute border-[1px] border-zinc-200 rounded-full text-zinc-200 px-5 py-1 left-10 bottom-10">
            BUSSINESS BOOTCAMP
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cards;
