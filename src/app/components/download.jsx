import React from "react";
import Image from "next/image";
import chrome from "../../images/logo-chrome.svg";
import firefox from "../../images/logo-firefox.svg";
import opera from "../../images/logo-opera.svg";
import dots from "../../images/bg-dots.svg";
const items = [
  { img: chrome, text: "Add to chrome", content: "minimum version 62" },
  { img: firefox, text: "add to firefox", content: "minimum version 55" },
  { img: opera, text: "add to opera", content: "minimum version 47" },
];

const buttonStyles = [
  "bg-[#5368dfff] text-white hover:bg-transparent hover:text-[#5368dfff] border border-[#5368dfff]",
  "bg-[#5368dfff] text-white border border-[#5368dfff] hover:bg-transparent hover:text-[#5368dfff]",
  "bg-[#5368dfff] text-white hover:bg-transparent hover:text-[#5368dfff] border border-[#5368dfff]",
];

const Download = ({}) => {
  return (
    <div>
      <div className=" px-8 mt-15">
        <h2 className="font-medium text-3xl mt-10 text-center text-[#252b46ff]">
          Download the extension
        </h2>
        <p className="text-center leading-5 md:max-w-md mx-auto text-[#b1b1b1] my-5">
          We've got more browsers in the pipeline. Please do let us know if
          you've got a favorite you'd like us to prioritize.
        </p>
      </div>

      <div className="flex flex-col justify-center items-center gap-6 md:flex-row">
        {items.map((item, index) => (
          <div
            key={index}
            className={`shadow-lg rounded-lg pt-10 md:pt-5 pb-5 flex flex-col justify-center items-center
      ${index === 1 ? "md:mt-10" : ""}
      ${index === 2 ? "md:mt-20" : ""}
    `}
          >
            <Image src={item.img} alt="" />
            <h2 className="font-medium text-2xl mt-5 text-center capitalize text-[#252b46ff]">
              {item.text}
            </h2>
            <p className="mb-6 mt-1 text-[#b1b1b1] capitalize">
              {item.content}
            </p>
            <Image src={dots} alt="" />
            <button
              className={`py-3 px-4 mt-6 mx-auto rounded-md font-medium capitalize
    transition-colors duration-200 ${buttonStyles[index]}
  `}
            >
              Add & install extension
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Download;
