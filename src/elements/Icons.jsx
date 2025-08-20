// social media icons 
import { TiSocialFacebook } from 'react-icons/ti';
import { FaInstagram } from 'react-icons/fa6';
import { FaSnapchat } from 'react-icons/fa6';
import { FaWhatsapp } from 'react-icons/fa';

// burger icon 
import { RxHamburgerMenu } from "react-icons/rx";

// about icons 
import { MdManageSearch } from "react-icons/md";
import { FaUsersViewfinder } from "react-icons/fa6";
import { GiMeshNetwork } from "react-icons/gi";

// dark mode toggle icons 
import { FaRegSun } from "react-icons/fa";
import { FaRegMoon } from "react-icons/fa";



// ======== social media 
export const iconsArray = [
  { app: <TiSocialFacebook />, url: 'https://www.facebook.com/' },
  { app: <FaInstagram />, url: 'https://www.instgram.com/' },
  { app: <FaSnapchat />, url: 'https://www.snapShat.com/' },
  { app: <FaWhatsapp />, url: 'https://www.whatsapp.com/' },
];
// ========= burger 
export const BurgerIcon = (<RxHamburgerMenu/>)

// =============== about 

export const Search = ( <MdManageSearch className={`text-2xl transition-all duration-1000 ml- group-hover:text-4xl group-hover:rotate-380`}/>)
export const Find = ( <FaUsersViewfinder className={`text-2xl transition-all duration-1000 ml-4 group-hover:text-4xl group-hover:rotate-380`}/>)
export const Build = ( <GiMeshNetwork className={`text-2xl transition-all duration-1000 ml-4 group-hover:text-4xl group-hover:rotate-380`}/>)


export const Light = (<FaRegSun className='text-yellow-600 m-auto' />) 
export const Dark = (<FaRegMoon className='text-white m-auto'/>) 