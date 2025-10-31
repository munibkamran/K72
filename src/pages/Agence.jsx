import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef, useEffect } from "react";

const Agence = () => {
  gsap.registerPlugin(ScrollTrigger);
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);

  const imageArray = [
    "https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7",
    "https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64",
    "https://k72.ca/images/teamMembers/HugoJoseph_480x640.jpg?w=480&h=640&fit=crop&s=f152025b8a59b062d1e7978b5d6544c3",
    "https://k72.ca/images/teamMembers/SophieA_480x640.jpg?w=480&h=640&fit=crop&s=fcb556060c29623e706dfbc4eeca87ac",
    "https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6",
    "https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847",
  ];

  useGSAP(() => {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        start: "top 18%",
        end: "top -275%",
        scrub: 1,
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: "transform",
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          // scroll-based image change
          const progress = self.progress;
          const imageIndex = Math.floor(progress * imageArray.length);
          imageRef.current.src =
            imageArray[imageIndex] || imageArray[imageArray.length - 1];
        },
      },
    });
  });

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % imageArray.length;

      gsap.to(imageRef.current, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          imageRef.current.src = imageArray[index];
          gsap.to(imageRef.current, { opacity: 1, duration: 0.5 });
        },
      });
    }, 2500); // 2.5 sec per change

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="section1 py-1 relative">
        {/* Image Div */}
        <div
          ref={imageDivRef}
          className="
            absolute
            left-[25%]
            top-[10%]
            lg:top-[30%]
            lg:w-[14vw]
            lg:h-[40vh]
            h-[26vh]
            w-[32vw]
            rounded-xl
            z-50
            overflow-hidden
          "
        >
          <img
            ref={imageRef}
            className="rounded-3xl h-full w-full object-cover transition-opacity duration-500"
            src={imageArray[0]}
            alt=""
          />
        </div>

        {/* Text Div */}
        <div className="font-[font2] relative">
          <div className="lg:mt-[55vh] mt-[30vh]">
            <h1 className="lg:text-[20vw] text-[17vw] text-center uppercase leading-[16vw] text-black">
              Soixan7e <br />
              Douze
            </h1>
          </div>
          <div className="lg:pl-[40%] mt-20 p-2">
            <p className="lg:text-6xl text-black font-[font2] sm:leading-tight sm:text-lg">
              Notre curiosité nourrit notre créativité. On reste humbles et on
              dit non aux gros egos, même le vôtre. Une marque est vivante. Elle
              a des valeurs, une personnalité, une histoire. Si on oublie ça, on
              peut faire de bons chiffres à court terme, mais on la tue à long
              terme. C’est pour ça qu’on s’engage à donner de la perspective,
              pour bâtir des marques influentes.
            </p>
          </div>
        </div>
      </div>

      <div className="section2"></div>
    </>
  );
};

export default Agence;
