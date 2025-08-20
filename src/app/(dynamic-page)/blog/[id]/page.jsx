import categorys from "@/app/(dynamic-page)/portfolio/[category]/catgoryData"
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

// fetching category data 
function Posts({ params }) {
  const category = categorys.find((c) =>
    c.photos.some((photo) => photo.id === params.id)
  );

  const photoData = category?.photos.find(
    (photo) => photo.id === params.id
  );
  if (!photoData){
    return notFound()
  }
  return (
    <div className="min-h-screen py-12 px-6 md:px-20">
      {/* retunr to main page  */}
      <div className="mb-8">
        <Link
          href={`/blog/`}
          className="text-MainColor hover:text-white font-medium"
        >
          ← go back to Blog 
        </Link>
      </div>

      {/* image */}
      <div className="relative w-full max-w-5xl mx-auto h-[450px] mb-10 rounded-2xl overflow-hidden shadow-lg">
        <Image
          src={photoData.photo}
          alt={photoData.main}
          fill
          className="object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Subject */}
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-extrabold text-MainColor mb-4">
          {photoData.main}
        </h1>
        <p className="text-lg text-MainColor leading-relaxed">
          {photoData.paragraph}
        </p>
      </div>
{/* Some Details */}
      <div className="max-w-4xl mx-auto mt-12 grid md:grid-cols-3 gap-6 text-center">
        <div className="bg-MainColor rounded-xl p-6 shadow-md">
          <h3 className="text-xl font-semibold text-DarkColor mb-2">Type</h3>
          <p className="">{category.title}</p>
        </div>
        <div className="bg-MainColor rounded-xl p-6 shadow-md">
          <h3 className="text-xl font-semibold text-DarkColor mb-2">Data add</h3>
          <p className="">10 Aug 2025</p>
        </div>
        <div className="bg-MainColor rounded-xl p-6 shadow-md">
          <h3 className="text-xl font-semibold text-DarkColor mb-2">Writer</h3>
          <p className="">Our Team</p>
        </div>
      </div>
    </div>
  );
}

export default Posts