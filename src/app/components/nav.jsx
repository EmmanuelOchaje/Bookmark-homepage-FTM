import React from "react";
import Image from "next/image";
import logo from "../../images/logo-bookmark.svg";
import menu from "../../images/icon-hamburger.svg";

import Link from "next/link";

const Nav = (props) => {
  return (
    <div className="flex justify-between px-8 pt-10 md:px-30 items-center">
      <Image src={logo} className="" />
      <div className="md:flex gap-6 items-center hidden">
        {["features", "pricing", "contact"].map((item) => (
          <Link href={""} className="uppercase tracking-widest text-xs">
            {item}
          </Link>
        ))}
        <button className="bg-[#fa5757ff] text-white uppercase rounded-lg px-6 py-2 text-xs tracking-widest">
          login
        </button>
      </div>
      <Image src={menu} className="md:hidden" />
    </div>
  );
};

export default Nav;
