
import AboutBackground from '/public/pexels-fauxels-3182781.jpg'
import Image from 'next/image'
import AboutQuestions from './AboutQuestions'
import MyBtn from '@/elements/Button'
import { Search } from '@/elements/Icons'
import { Find } from '@/elements/Icons'
import { Build } from '@/elements/Icons'
export default function About() {
  return (
    <div className='px-5 py-10 md:px-20 overflow-hidden'>

      <div className="background-container relative h-80 group ">
        <Image src={AboutBackground} alt='people meating' className='object-cover transition-all ease-in rounded-xl  saturate-0  group-hover:saturate-100 ' fill/>

        <div className="text w-[200px]  bg-MainColor absolute duration-1000 left-0 bottom-0 m-5 p-2 transition-all  group-hover:w-5xl group-hover:md:text-center">
          <h1 className='text-3xl'>Digital Storytellers</h1> 
          <p className='text-xl'>Handcrafting award winning digital experiences</p>
        </div>
        
      </div>

      <AboutQuestions/>

      <ul className='flex flex-col md:flex-row justify-between mt-10 gap-5 md:gap-0 '>
        <li className='bg-MainColor h-15 text-DarkColor flex justify-center items-center w-full md:w-50 rounded-2xl transition-all duration-1000 group shadow-transparent shadow-sm hover:shadow-xl hover:mb-2 hover:shadow-MainColor'>Search {Search}</li>
        <li className='bg-MainColor h-15 text-DarkColor flex justify-center items-center w-full md:w-50 rounded-2xl transition-all duration-1000 group shadow-transparent shadow-sm hover:shadow-xl hover:mb-2 hover:shadow-MainColor'>Build {Build}</li>
        <li className='bg-MainColor h-15 text-DarkColor flex justify-center items-center w-full md:w-50 rounded-2xl transition-all duration-1000 group shadow-transparent shadow-sm hover:shadow-xl hover:mb-2 hover:shadow-MainColor'>Find {Find}</li>
      </ul>
      <MyBtn text={'Contact Us'} style="block mt-10 mx-auto " handleEvent={null} url="/contact"/>
    </div>
  )
}
