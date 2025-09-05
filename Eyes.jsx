import React, { useEffect, useState } from "react";

function Eyes() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      let mouseX = e.clientX;
      let mouseY = e.clientY;

      let deltaX = mouseX - window.innerWidth / 2;
      let deltaY = mouseY - window.innerHeight / 2;

      let angle = Math.atan2(deltaY, deltaX);

      // pupil ko thoda sa hi move karna hai (max 30px tak)
      let radius = 30;
      let x = Math.cos(angle) * radius;
      let y = Math.sin(angle) * radius;

      setPosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="eyes w-full h-screen overflow-hidden">
      <div data-scroll data-scroll-speed = {-.7} className='relative w-full h-full bg-cover bg-center bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg")]'></div>
      <div className="absolute flex gap-10 top-1/2 left-1/2 -translate-x-[50%] translate-y-[820%]">
        {/* Left Eye */}
        <div className="flex items-center justify-center w-[15vw] h-[15vw] rounded-full bg-zinc-100">
          <div className="relative w-2/3 h-2/3 rounded-full bg-zinc-900 flex items-center justify-center">
            <div
              style={{
                transform: `translate(${position.x}px, ${position.y}px)`,
              }}
              className="w-10 h-10 rounded-full bg-zinc-100"
            ></div>
          </div>
        </div>

        {/* Right Eye */}
        <div className="flex items-center justify-center w-[15vw] h-[15vw] rounded-full bg-zinc-100">
          <div className="relative w-2/3 h-2/3 rounded-full bg-zinc-900 flex items-center justify-center">
            <div
              style={{
                transform: `translate(${position.x}px, ${position.y}px)`,
              }}
              className="w-10 h-10 rounded-full bg-zinc-100"
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Eyes;
