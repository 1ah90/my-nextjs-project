import React from "react";
import categorys from "./catgoryData";
import MyBtn from '@/elements/Button'
import Image from "next/image";
export default function PortfolioPage({ params }) {
  const category = categorys.find((c) => c.title === params.category);

  if (!category) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-2xl text-white">
        <p> What you looking for is not found.<br /> sorry !</p>
        <MyBtn url="/" text={'Go Back'} handleEvent={null}/>
      </div>
    );
  }

  return (
    <div className="px-6 py-10 md:px-20">
      <h1 className="text-4xl text-MainColor mt-15 mb-5">{category.title}</h1>
      <h1 className="text-xl white space-break-spaces mb-10">{category.decs}</h1>

      <div className="">
        {category.photos.map((photo , i) => (

          <div
            key={i}
            className="rounded-xl  overflow-hidden mb-5 border-2 border-MainColor  shadow-MainColor/50 shadow-lg flex justify-between items-center flex-col  lg:flex-row lg:even:flex-row-reverse"
          >
            <div className="p-10 lg:pl-10 flex-1 ">
              <h2 className="text-3xl font-semibold mb-2">{photo.main}</h2>
              <p className="">{photo.paragraph}</p>
            </div>
            <div className="relative w-screen overflow-hidden  lg:w-100 h-52"> 
              <Image src={photo.photo} className="object-cover" alt="photo" fill/>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
