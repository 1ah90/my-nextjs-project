import Image from "next/image";
import Hero from "/public/undraw_design-components_529l.svg"
import MyBtn from '@/elements/Button'
export default function Home() {
  return (
    <div className="flex flex-col md:flex-row justify-between px-5  py-20 md:px-20 gap-3 ">

      <div className="text-left flex-1 flex capitalize  flex-col justify-center gap-6  ">
        <h1 className="bg-[200%_200%] text-5xl bg-gradient-to-t from-white to-MainColor  bg-clip-text text-transparent ">
          better design for your digital products.</h1>
        <p className="w-fit">turning your idea into reality . we bring together the teams from the global text industy.</p>
        <MyBtn text={'See Our Works'} style="text-white" handleEvent={null} url="/portfolio"/>
      </div>

      <Image src={Hero} alt="hero-image " className="animagtion-main flex-1  hidden md:block" width={200} height={200}  />

    </div>


  );
}
