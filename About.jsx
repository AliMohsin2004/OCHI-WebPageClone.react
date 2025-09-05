import React from "react";

function About() {
  return (
    <div className="w-full py-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black">
      <h1 className="font-sans font-md text-[4vw] px-20 leading-[4.5vw] tracking-tight">
        We craft category-defining presentations, brand identities, and digital
        experiences that drive funding, sales, and market leadership.
      </h1>

      <div className="w-full mx-2 flex gap-3 border-t-[1px] pt-10 mt-20 border-[#9aad54]">
        <div className="w-1/2">
          <h1 className="font-sans font-md text-6xl  ">Our approach:</h1>
          <button className=" flex uppercase gap-10 items-center  px-10 py-6 bg-zinc-900 rounded-full text-white mt-10 ">
            Read More
            <div className="w-2 h-2 bg-zinc-100  rounded-full "></div>
          </button>
        </div>
        <div className="w-1/2 h-[70vh] rounded-2xl bg-[#9eb647] -mx-10">
          <img
            className="w-full h-[70vh] rounded-2xl shadow-md"
            src="./src/components/img/img.jpg"
            alt=""
          />
        </div>
      </div>
    </div>
  );
}

export default About;
