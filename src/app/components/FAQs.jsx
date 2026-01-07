"use client";
import Image from "next/image";
import React, { useState } from "react";
import arrow from "../../images/icon-arrow.svg";
// import arrow from "../../images/icon-arrow.svg";

const faqs = [
  {
    question: "What is a Bookmark",
    answer:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ex maiores, omnis enim, voluptatibus vitae assumenda, autem placeat officiis consequatur ad provident? Iure sed eligendi inventore asperiores explicabo esse ex culpa.",
  },
  {
    question: "How can I request a new browser",
    answer:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ex maiores, omnis enim, voluptatibus vitae assumenda, autem placeat officiis consequatur ad provident? Iure sed eligendi inventore asperiores explicabo esse ex culpa.",
  },
  {
    question: "Is there a mobile app",
    answer:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ex maiores, omnis enim, voluptatibus vitae assumenda, autem placeat officiis consequatur ad provident? Iure sed eligendi inventore asperiores explicabo esse ex culpa.",
  },
  {
    question: "What about other Chromium browsers",
    answer:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ex maiores, omnis enim, voluptatibus vitae assumenda, autem placeat officiis consequatur ad provident? Iure sed eligendi inventore asperiores explicabo esse ex culpa.",
  },
];

const FAQs = () => {
  const [open, setOpen] = useState(null);

  return (
    <div className="px-8 mt-20">
      <h2 className="font-medium text-3xl  text-[#252b46ff] text-center">
        Freuently asked questions
      </h2>
      <p className="text-center text-[#252b46ff] md:max-w-md mx-auto leading-5 text-[#b1b1b1 my-5">
        Here are some of our FAQs. If you have any of other questions you'd like
        answered please feel free to email us.
      </p>

      <div className="md:max-w-lg md:border-t border-gray-300 mx-auto my-10">
        {faqs.map((item, index) => (
          <div className="border-b-[.5px] border-gray-300">
            <div
              onClick={() => setOpen(open === index ? null : index)}
              className="flex  text-[#252b46ff] hover:text-[#fa5757ff] justify-between cursor-pointer items-center py-4"
            >
              <p className="text-sm">{item.question}?</p>
              <Image
                src={arrow}
                className={`w-3 h-2 filter ${
                  open === index
                    ? "invert red saturate-500 hue-rotate-330 rotate-180"
                    : ""
                }`}
              />
            </div>
            <p
              className={`mb-4 leading-7 text-sm text-[#252b46ff] ${
                open === index ? "block" : "hidden"
              }`}
            >
              {item.answer}
            </p>
          </div>
        ))}
        <div className="flex mt-10 mb-20 justify-center">
          <button className="bg-[#5368dfff] text-white py-3 px-4 rounded-md font-medium">
            More info
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQs;
