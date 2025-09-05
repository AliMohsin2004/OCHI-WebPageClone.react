import { motion } from "framer-motion";
import React from "react";
import { FaArrowUpLong } from "react-icons/fa6";

function LandingPage() {
  motion;
  return (
    <div data-scroll data-scroll-section data-scroll-speed= {-.3} className="w-full h-screen  bg-zinc-900 pt-1 flex flex-col justify-between">
      {/* ===== Top Text Section ===== */}

      <div className="textstructure mt-32 px-20">
        {["We create", "Eye Opening", "Presentations"].map((items, index) => {
          return (
            <div key={index} className="masker">
              <div className="w-fit flex items-end overflow-hidden">
                {index === 1 && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "8vw" }}
                    transition={{ ease: [0.76, 0, 0.24, 1], duration: 1 }}
                    className="mr-[1vw] w-[8vw] rounded-md h-[5.8vw] relative bg-green-500"
                  ></motion.div>
                )}
                <h1 className="pt-[2vw] uppercase text-[6.5vw] leading-[0.9] font-sans font-bold">
                  {items}
                </h1>
              </div>
            </div>
          );
        })}
      </div>

      {/* ===== Footer Section ===== */}

      <div className="border-t border-zinc-800 flex justify-between items-center py-5 px-20">
        {[
          "Presentation and storytelling agency",
          "For innovation teams and global brands",
        ].map((items, index) => (
          <p
            key={index}
            className="text-md font-light leading-none tracking-tighter"
          >
            {items}
          </p>
        ))}

        <div className="start flex items-center gap-5">
          <div className="px-5 py-2 border-2 border-zinc-500 font-light text-md uppercase rounded-full">
            start the project
          </div>

          <div className="w-10 h-10 flex items-center justify-center border border-zinc-300 rounded-full">
            <span className="rotate-45">
              <FaArrowUpLong />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
