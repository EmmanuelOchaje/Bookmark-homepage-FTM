import React from "react";
import Image from "next/image";
import heroImg from "../../images/illustration-hero.svg";
const Hero = ({}) => {
  return (
    <div className="flex justify-between flex-col-reverse md:flex-row md:pl-30">
      <div className="py-10 md:max-w-lg mr-auto my-auto md:px-0 px-8">
        <h1 className="text-[#252b46ff] font-medium capitalize md:text-left max-w-xs text-3xl text-center">
          a simple bookmark manager
        </h1>
        <p className="text-center md:text-left text-md text-[#b1b1b1] mt-4 max-w-md">
          A clean interface to organize your favorite websites. Open a new
          browser tab and see your sites load instantly. Try it for free.{" "}
        </p>
        <div className="flex mt-4 mb-10 justify-center md:justify-start gap-5 mx-auto">
          <button className="rounded-lg cursor-pointer text-sm font-medium hover:border-[#5368dfff] md:bg-transparent shadow-md text-white py-3 px-2 bg-[#5368dfff]">
            Get in on Chrome
          </button>
          <button className="rounded-lg hover:border-[#252b46ff] cursor-pointer text-sm font-medium shadow-md py-3 px-2 text-[#252b46ff] bg-[#f7f7f7ff]">
            Get in on Firefox
          </button>
        </div>
      </div>
      <div className="flex justify-center items-center pt-16 pb-1 relative">
        <Image src={heroImg} className="z-10" />
        <div className="bg-[#5368dfff] h-[62.5%] 30 right-0 bottom-0 rounded-l-full absolute w-[80%]"></div>
      </div>
    </div>
  );
};

export default Hero;
