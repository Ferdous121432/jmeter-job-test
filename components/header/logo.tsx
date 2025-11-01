import React from "react";
import Image from "next/image";
import logo from "../../public/assets/logo.png";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="">
      <Image src={logo} alt="Logo" className="h-[28.5px] w-[32.5px]" />
    </Link>
  );
}
