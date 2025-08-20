import categorys from "../portfolio/[category]/catgoryData"
import Image from "next/image"
import Link from "next/link"
function Blog() {
  return (
    <div className="px-6 py-10 md:px-20">
    {categorys.map((category , i )=>(
      <div key={i} className="">
          <div className="grid mb-10 gap-6 sm:grid-cols-2 lg:grid-cols-3  ">
              {category.photos.map((photo , i) => (
              <Link
                key={`${category.id}-${i}`}
                href={`/blog/${photo.id}`}
                className="rounded-xl bg-DarkColor overflow-hidden border-2 border-MainColor shadow-MainColor/50 shadow-md  hover:shadow-lg hover:scale-[1.02] transition duration-300"
              >
                <div className="p-6">
                  <h2 className="text-2xl font-semibold mb-2">{photo.main}</h2>
                  <p className="text-sm opacity-80">{photo.paragraph}</p>
                </div>
                <div className="relative w-full h-52 ">
                  <Image
                    src={photo.photo}
                    className="object-cover "
                    alt="photo"
                    fill
                  />
                </div>
              </Link>

              ))}
            </div>
      
          </div>
        ))}
</div>
      )
}

export default Blog