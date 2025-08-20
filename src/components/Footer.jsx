import { iconsArray } from "@/elements/Icons"
import Link from "next/link"
import Logo from "@/elements/Logo"

function Footer() {
  return (
    <div className="bg-MainColor rounded-t-2xl pb-20 pt-10 flex justify-between items-center px-10 gap-3 ">
      {/* logo  */}
      <Logo/>
        {/* Copyright */}
        <p className="text-[10px] md:text-sm">Copyright 2025 by Skornta Data. All Rights Reserved. Skornta is Powered by Ahmad</p>
      {/* social media linkk  */}
      <ul className="space-x-5 md:flex text-2xl ">
        {iconsArray.map((icon ,i) => (
        <li key={i} className="transition-all opacity-50 hover:opacity-100">
          <Link target="_blank" href={icon.url}>{icon.app}</Link>
        </li>
        ))}
      </ul>
    </div>
  )
}

export default Footer