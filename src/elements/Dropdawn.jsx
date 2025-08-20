'use client'
import { useState , useEffect , useRef } from "react"
import Link from "next/link"
import { BurgerIcon } from "@/elements/Icons"

function Dropdawn({links}) {
  const [openDropdawn , setOpenDropDawn] = useState(false)
  const menuRef = useRef(null);
  // close dropdawn when use click outside the box
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenDropDawn(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
      <div className="relative z-50  sm:hidden">
        <label  onClick={()=> setOpenDropDawn((prev)=>!prev)} className="cursor-pointer transition-all opacity-100 md:opacity-50 hover:opacity-100 ">{BurgerIcon}</label>
        <ul  ref={menuRef} 
    className={`space-x-5 flex flex-col absolute right-0 top-10 rounded-2xl bg-MainColor overflow-hidden transition-all duration-500 ease-in-out
      ${openDropdawn ? "max-h-[450px] opacity-100" : "max-h-0 opacity-0"}
    `}>
          {links.map((link)=>(
            <li className="transition-all  w-full border-b-2 border-white text-center rounded-2xl shadow-md shadow-DarkColor hover:border-b-MainColor hover:bg-DarkColor" key={link.id} onClick={()=> setOpenDropDawn((prev)=>!prev)} >
              <Link className="p-10 block"  href={link.path}>
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
        
      </div>
  )
}

export default Dropdawn