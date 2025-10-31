import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useContext, useRef } from "react";
import { NavbarContext } from "../context/NavContext";
import { Link } from "react-router-dom";
const FullScreenNav = () => {
  const fullNavLinkRef = useRef(null);
  const fullScreenRef = useRef(null);
  const [navOpen, setNavOpen] = useContext(NavbarContext);
  console.log(navOpen);

function gsapAnimation() {
  const tl = gsap.timeline();

  tl.to(".stairing", {
    delay: 0.1,
    height: "100%",
    stagger: {
      amount: -0.3,
    },
  });

  tl.to(".link", {
    rotateX: 0,
    opacity: 1,
    stagger: {
      amount: 0.3,
    },
  });

  tl.to(".navLink", {
    opacity: 1,
    delay:0.1,
    y:20
  });

  // 👇 Fade-in the email smoothly with a small delay
  tl.fromTo(
    ".email p",
    {
      opacity: 0,
      y: 20,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: "power2.out",
      delay: 0.3,
    }
  );
}



function gsapAnimationReverse() {
  const tl = gsap.timeline();

  // 👇 Instantly hide email first (no delay)
  tl.set(".email p", {
    opacity: 0,
    y: 20,
  });

  tl.to(".link", {
    rotateX: 90,
    opacity: 0,
    stagger: {
      amount: 0.1,
    },
  });

  tl.to(".stairing", {
    height: 0,
    stagger: {
      amount: -0.1,
    },
  });

  tl.to(".navLink", {
    opacity: 0,
    delay:"none",
    duration:0.1
  });

  tl.to("#fullscreennav", {
    display: "none",
  });
}




  useGSAP(() => {
    if (navOpen) {
      document.body.style.overflow = "hidden";

      gsap.to("#fullscreennav", {
        display: "block",
      });

      gsapAnimation();
    } else {
      gsapAnimationReverse();
    }
  }, [navOpen]);

  return (
    <div
      ref={fullScreenRef}
      id="fullscreennav"
      className="z-[9999] h-screen w-full overflow-hidden absolute text-white"
    >
      <div className="h-screen fixed w-full">
        <div className="h-full flex w-full">
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={fullNavLinkRef} className="relative">
        <div className="navLink flex w-full justify-between items-start px-1">
          <Link to={"/"} className="">
            <div className="lg:w-32 w-22">
              <svg
                className="w-full"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 103 44"
              >
                <path
                  fill="white"
                  d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
                ></path>
              </svg>
            </div>
          </Link>
          <div
            onClick={() => {
              setNavOpen(false);
            }}
            className="h-24 w-24 lg:h-32 relative lg:w-32 cursor-pointer"
          >
            <div className="lg:h-34 h-25 w-0.5 absolute bg-[#D3FD50] -rotate-45 origin-top"></div>
            <div className="lg:h-34 h-25 w-0.5 absolute bg-[#D3FD50] right-8 rotate-45 origin-top"></div>
          </div>
        </div>
        <div className="mt-26 lg:mt-0">
          <div className="link origin-top relative border-t-1 lg:border-white border-gray-300 ">
            <h1 className="font-[font2] lg:text-[8vw] text-[15vw] text-center leading-[0.8] pt-3 uppercase">
              Projets
            </h1>
            <div className="moveLink absolute flex top-0 bg-[#D3FD50] text-black">
              <div className="flex items-center moveX ">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt=""
                />
              </div>
              <div className="flex items-center moveX">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top relative border-t-1 lg:border-white border-gray-300 ">
            <h1 className="font-[font2] lg:text-[8vw] text-[15vw] text-center leading-[0.8] pt-3 uppercase">
              Agence
            </h1>
            <div className="moveLink absolute flex top-0 bg-[#D3FD50] text-black">
              <div className="flex items-center moveX ">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt=""
                />
              </div>
              <div className="flex items-center moveX">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt=""
                />
              </div>
            </div>
          </div>
         <div className="link origin-top relative border-t-1 lg:border-white border-gray-300 ">
            <h1 className="font-[font2] lg:text-[8vw] text-[15vw] text-center leading-[0.8] pt-3 uppercase">
              Contact
            </h1>
            <div className="moveLink absolute flex top-0 bg-[#D3FD50] text-black">
              <div className="flex items-center moveX ">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt=""
                />
              </div>
              <div className="flex items-center moveX">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top relative border-t-1 lg:border-white border-gray-300  border-b-1">
            <h1 className="font-[font2] lg:text-[8vw] text-[15vw] text-center leading-[0.8] pt-3 uppercase">
              Blogue
            </h1>
            <div className="moveLink absolute flex top-0 bg-[#D3FD50] text-black">
              <div className="flex items-center moveX ">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt=""
                />
              </div>
              <div className="flex items-center moveX">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] text-center lg:leading-[0.8] lg:pt-10 uppercase">
                  Pour Tout voir
                </h2>
                <img
                  className="lg:h-32 h-16 rounded-full shrink-0 lg:w-78 w-34 object-cover"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt=""
                />
              </div>
            </div>
          </div>
           <div className="email">
            <p className="text-center mt-22 font-[font2]">munibDev23@gmail.com</p>
          </div>
        </div>
         
          
        
      </div>
    </div>
  );
};

export default FullScreenNav;
