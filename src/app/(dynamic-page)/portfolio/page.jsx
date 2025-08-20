
import Link from "next/link"
import Image from "next/image"
import image1 from "/public/pexels-timmossholder-5614516.jpg"
import image2 from "/public/pexels-djordje-petrovic-590080-2102416.jpg"
import image3 from "/public/pexels-kadiremir-31148083.jpg"

const categorys = [
  {image : image1 , id : '1' , title :"Illustration" },
  {image : image2 , id : '2',title : "Websites"},
  {image : image3 , id : '3', title : "Applications"},
]
export default function Portfolio() {
  return (
    <div className="">
      <h2 className="text-2xl mb-10">Choose a Gallery</h2>

      <ul className="flex flex-col gap-10 md:flex-row">
          {categorys.map((work)=> (
        <li key={work.id} >
        <Link className="relative overflow-hidden group h-70 w-60 block transition-all duration-1000 outline-8  outline-white hover:outline-MainColor hover:rounded-lg" href={`/portfolio/${work.title}`}>
          <Image className="object-cover transition-all duration-1000 group-hover:scale-125  group-hover:rotate-12 " src={work.image} fill alt="website-photo"/>
          <h2 className="z-50 text-3xl p-5 bg-DarkColor rounded-tr-2xl absolute bottom-0 inset-shadow-sm inset-shadow-MainColor/100 transition-all duration-700 group-hover:pl-15  group-hover:inset-shadow-2xs">
          {work.title}
          </h2>
        </Link>

        </li>
          ))}
      </ul>
    </div>
  )
}
