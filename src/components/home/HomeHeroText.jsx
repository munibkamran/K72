import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] text-white py-5 mt-[290px] lg:mt-0">
      <div className="lg:text-[9.5vw] text-[11.5vw] uppercase lg:leading-[8vw] leading-[11vw] flex items-center justify-center">L'étincelle</div>
      <div className="lg:text-[9.5vw] text-[11.5vw] uppercase lg:leading-[8vw] leading-[11vw] flex items-start justify-center">
        qui
        <div className="h-[8vw] w-[16vw] rounded-full overflow-hidden lg:-mt-5 mt-1">
          <Video />
        </div>
        génère
      </div>
      <div className="lg:text-[9.5vw] text-[11.5vw] uppercase lg:leading-[8vw] leading-[11vw] flex items-center justify-center">
        la créativité
      </div>
    </div>
  );
};

export default HomeHeroText;
