import React from "react";

const Update = () => {
  return (
    <div className="bg-[#5368dfff] px-8 md:py-14 text-white py-8 flex justify-center flex-col">
      <div className="md:max-w-md mx-auto">
        <h3 className="uppercase text-center font-sm tracking-[.25rem] text-xs my-2 md:my-5">
          35,000+ already joined
        </h3>
        <h2 className="text-2xl mb-5 md:w-sm text-center font-medium">
          Stay up-to-date with what we're doing
        </h2>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Enter email address"
            className="py-4 md:py-3 w-full bg-white text-gray-500 md:flex-7 rounded-md px-5"
          />
          <button className="bg-[#fa5757ff] rounded-md py-4 md:py-3 md:flex-3 w-full">
            Contact us
          </button>
        </div>
      </div>
    </div>
  );
};

export default Update;
