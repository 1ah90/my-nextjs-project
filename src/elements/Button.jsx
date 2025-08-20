'use client '

import Link from "next/link"

function Button({text, handleEvent = () => {},style='' , url=''}) {
  return (
    <Link href={url}>
    <button 
    onClick={handleEvent}
    className={` w-fit px-5 py-2 transition-all cursor-pointer bg-MainColor text-center rounded-md text-white/50 hover:text-white/100 ${style}`}>
      {text}
    </button>
    </Link>
  )
}

export default Button