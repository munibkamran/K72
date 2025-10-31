import React from "react";

const ProjectCard = ({ image1, image2 }) => {
  return (
    <>
      <div className="group relative lg:w-1/2 transition-all h-full hover:rounded-[70px] overflow-hidden">
        <img className="h-full w-full object-cover" src={image1} alt="" />
        <div className="opacity-0 group-hover:opacity-100 absolute flex items-center justify-center top-0 left-0 bg-black/10 h-full w-full">
          <h2 className="uppercase text-6xl font-[font1] border-2 pt-4 px-5 text-white border-white rounded-full">
            Voir le projet
          </h2>
        </div>
      </div>
      <div className="group relative lg:w-1/2 transition-all h-full hover:rounded-[70px] overflow-hidden">
        <img className="h-full w-full object-cover" src={image2} alt="" />
        <div className="opacity-0 group-hover:opacity-100 absolute flex items-center justify-center top-0 left-0 bg-black/10 h-full w-full">
          <h2 className="uppercase text-6xl font-[font1] border-2 pt-4 px-5 text-white border-white rounded-full">
            Voir le projet
          </h2>
        </div>
      </div>
    </>
  );
};

export default ProjectCard;
