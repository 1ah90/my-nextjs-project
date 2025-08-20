import Link from "next/link"
import Logo from "@/elements/Logo"
import Dropdawn from "@/elements/Dropdawn"
import DarkModeToggle from "@/elements/DarkModeToggle"
const links = [{
  id:'1',
  title:'Blog',
  path:'/blog'
},
{
  id:'2',
  title:'About',
  path:'/about'
},
{
  id:'3',
  title:'Contact',
  path:'/contact'
},
{
  id:'4',
  title:'Portfolio',
  path:'/portfolio'
}
]


function Navbar
() {
  return (
    <div className="bg-MainColor  py-5 px-10 sm:px-10 rounded-3xl h-20 w-10/12 m-auto flex  items-center justify-between">
      {/* logo  */}
      <Logo/>
      <div className="flex sm:space-x-5">
      {/* dark mode DarkModeToggle */}
      <DarkModeToggle/>

      {/* links nav  */}
      <ul className="space-x-5 hidden sm:block ">
      {links.map((link)=>(
        <Link className="transition-all opacity-50 hover:opacity-100" key={link.id} href={link.path}>
          {link.title}
        </Link>
      ))}
      </ul>
      </div>
      {/* dropdown for small screen===========  */}
      <Dropdawn links={links}/>
    </div>
  )
}

export default Navbar
