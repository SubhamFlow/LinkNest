"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [text, setText] = useState("");
  const router = useRouter();

  const createTree = () => {
    router.push(`/generate?handle=${text}`);
  };

  return (
    <div>
     <section className="relative bg-[#d2e823] min-h-screen grid grid-cols-1 lg:grid-cols-2 px-6 lg:px-0 pt-28 lg:pt-36">
    
    
    {/* google translate for the page */}
      <div className="absolute top-1 sm:top-28 right-4 sm:right-6 z-30">
    <div
      id="google_translate_element"
      className="bg-white/80 backdrop-blur-md shadow-md rounded-full px-4 py-2 text-sm border border-gray-200"
    ></div>
  </div>



        <div className="flex justify-center flex-col lg:ml-[8vw] gap-5 py-16">
          <h1 className="text-[#254f1a] font-bold text-4xl sm:text-5xl md:text-6xl lg:text-8xl leading-tight">
            A link in bio built for you.
          </h1>

       <p className="text-[#254f1a] text-base sm:text-lg md:text-xl">
            Join 70M+ people using Linktree for their link in bio. One link to
            help you share everything you create, curate and sell from your
            Instagram, TikTok, Twitter, YouTube and other social media profiles.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 my-3 w-full sm:w-auto">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              type="text"
              className="bg-white px-6 py-3 rounded-md focus:outline-none w-full sm:w-auto"
              placeholder="Enter your handle"
            />

            <button
              onClick={createTree}
              className="bg-[#254f1a] py-3 px-8 rounded-full text-white font-semibold w-full sm:w-auto"
            >
              Get Started free
            </button>
          </div>
        </div>  
        <div className="flex items-center justify-center flex-col lg:mr-[8vw] pb-16 lg:pb-0">
          <video
            autoPlay
            playsInline
            loop
            muted
            className="w-full max-w-md lg:max-w-full rounded-xl"
            poster="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/692eb9b488731835c528bb18_capture_1764669836574.webp"
          >
      <source
            src="https://assets.production.linktr.ee/static/curate/customise_your_linktree.webm"
              type="video/webm"
            />
            <source src="https://assets.production.linktr.ee/static/curate/customise_your_linktree.mp4" />
          </video>
        </div>
      </section>

      <section className="bg-[#2665d6] min-h-screen">
        <div></div>
      </section>
    </div>
  );
}
