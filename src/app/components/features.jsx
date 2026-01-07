"use client";
import React, { useState } from "react";
import Image from "next/image";
import heroImg1 from "../../images/illustration-features-tab-1.svg";
import heroImg2 from "../../images/illustration-features-tab-2.svg";
import heroImg3 from "../../images/illustration-features-tab-3.svg";

const arr = [
  {
    img: heroImg1,
    header: "Bookmark in one Click",
    text: "Organize your bookmarks however you like. Our simple drag-and-drop interfaces gives you complete control over how you manage your favorite sites.",
  },
  {
    img: heroImg2,
    header: "Intelligent Search",
    text: "Our powerful search feature will",
  },
  {
    img: heroImg3,
    header: "Share your Bookmarks",
    text: "Easily share your bookmarks and collection with others. Create a shareable link that can send at the click of a button.",
  },
];

const Features = () => {
  const [selected, setSelected] = useState(0);
  return (
    <div>
      <div className="px-8 my-3">
        <h2 className="font-medium text-3xl text-center text-[#252b46ff]">
          Features
        </h2>
        <p className="text-center leading-5 md:max-w-md mx-auto text-[#b1b1b1] my-5">
          Our aim is to make it quick and easy for you to access your favorite
          websites. Your bookmarks sync between your devices so you can access
          them on the go.
        </p>
        <div className="flex md:w-fit mx-auto md:border-t-0 md:border-b mt-10 border-gray-400 gap-6 justify-between">
          {["simple booking", "speed searching", "easy sharing"].map(
            (item, index) => (
              <div
                className="border-b md:border-none border-gray-400"
                key={index}
              >
                <p
                  className={`py-2 md:py-4 md:px-6 text-xs md:text-md hover:text-[#fa5757ff] text-[#252b46ff] ${
                    selected === index
                      ? "border-b-4 font-medium border-[#fa5757ff]"
                      : ""
                  } capitalize cursor-pointer text-lg mx-auto`}
                  onClick={() => setSelected(index)}
                >
                  {item}
                </p>
              </div>
            )
          )}
        </div>
      </div>
      {/* component */}
      <div className="flex flex-col md:flex-row md:items-center">
        {arr.map(
          (item, index) =>
            selected === index && (
              <React.Fragment key={index}>
                <div className="flex md:w-[50%] px-8 md:px-0 justify-center items-center md:pt-16 pt-10 pb-10 relative">
                  <Image
                    src={item.img}
                    className="z-10 md:mx-0 md:ml-auto mx-10"
                    alt={item.header}
                  />
                  <div className="bg-[#5368dfff] h-[66.5%] left-0 bottom-0 rounded-r-full absolute w-[70%]"></div>
                </div>
                <div className="px-8 md:w-[50%] md:px-20">
                  <h2 className="font-medium text-3xl mt-10 md:text-left text-center text-[#252b46ff]">
                    {item.header}
                  </h2>
                  <p className="text-center md:text-left leading-5 md:max-w-md md:text-balance text-[#b1b1b1] my-5">
                    {item.text}
                  </p>
                  <div className="flex mt-6 md:justify-start justify-center">
                    <button className="bg-[#5368dfff] text-white py-3 px-4 rounded-md font-medium">
                      More info
                    </button>
                  </div>
                </div>
              </React.Fragment>
            )
        )}
      </div>
    </div>
  );
};

export default Features;
