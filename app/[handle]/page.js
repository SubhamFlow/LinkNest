import Link from "next/link"
import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation";
export default async function Page({ params }) {
  const { handle } = await params
     const client = await clientPromise;
    const db = client.db("bittree")

    const collection = db.collection("links")

     const item = await collection.findOne({handle:handle})
     if(!item){
        return notFound()
     }
//   const item2={
//   "_id": {
//     "$oid": "69a1e117dc6feadcf36fc034"
//   },
//   "links": [
//     {
//       "link": "https://www.instagram.com/su_bham_13/",
//       "linktext": "instagram"
//     },
//     {
//       "link": "https://www.facebook.com/",
//       "linktext": "facebook"
//     }
//   ],
//   "handle": "subhamflow",
//   "pic": "https://avatars.githubusercontent.com/u/177905171?s=96&v=4"
// }
return (
  <div className="min-h-screen flex bg-purple-400 justify-center items-start py-16 px-4">
  {/* google translate */}
      <div className="absolute top-1 sm:top-28 right-4 sm:right-6 z-30">
    <div
      id="google_translate_element"
      className="bg-white/80 backdrop-blur-md shadow-md rounded-full px-4 py-2 text-sm border border-gray-200"
    ></div>
  </div>
    {item && (
      <div className="photo flex justify-center flex-col items-center gap-5 w-full max-w-md">

        <img
          src={item.pic}
          className="rounded-full w-24 h-24 md:w-28 md:h-28 object-cover"
          alt=""
        />

        <span className="font-bold text-xl md:text-2xl text-center">
          @{item.handle}
        </span>

        <span className="desc w-full text-center text-sm md:text-base">
          {item.desc}
        </span>

        <div className="links w-full">
          {item.links.map((item, index) => {
            return (
              <Link key={index} href={item.link}>
                <div className="py-4 px-4 shadow-lg bg-purple-100 rounded-md my-3 w-full flex justify-center text-center hover:bg-purple-200 transition">
                  {item.linktext}
                </div>
              </Link>
            )
          })}
        </div>

      </div>
    )}

  </div>
)}