import React from "react";

const Video = () => {
  return (
    <div className="h-full w-full">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-screen object-cover"
      >
        <source src="/video.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default Video;
