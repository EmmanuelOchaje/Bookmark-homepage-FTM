import Image from "next/image";
import React from "react";
import logo from "../../images/logo-bookmark.svg";
import facebook from "../../images/icon-facebook.svg";
import instagram from "../../images/icon-twitter.svg";
import Link from "next/link";

const Footer = (props) => {
  return (
    <div className="text-white flex flex-col md:flex-row md:px-30 md:justify-between items-center py-10 md:py-5 md:text-sm justify-center bg-[#252b46ff]">
      <Image src={logo} className="text-white brightness-50 invert" />
      <div className="flex flex-col md:flex-row my-4 gap-4">
        {["features", "pricing", "contact"].map((item) => (
          <Link href={""} className="text-center uppercase">
            {item}
          </Link>
        ))}
      </div>
      <div className="flex flex-row gap-7">
        {[facebook, instagram].map((item) => (
          <Image src={item} />
        ))}
      </div>
    </div>
  );
};

export default Footer;
