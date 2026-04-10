"use client"
import React from 'react'
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSearchParams } from 'next/navigation';

const Generate = () => {
  const searchParams = useSearchParams()

  const [links, setLinks] = useState([{ link: "", linktext: "" }])

  const handlechange = (index, link, linktext) => {
    setLinks((initialLinks) =>
      initialLinks.map((item, i) => {
        if (i === index) {
          return { link, linktext };
        } else {
          return item;
        }
      })
    )
  }

  const addLink = () => {
    setLinks(links.concat([{ link: "", linktext: "" }]))
  }

  const [handle, sethandle] = useState(searchParams.get("handle"))
  const [pic, setpic] = useState("")
  const [desc, setdesc] = useState("")

  const sumbitLinks = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      links: links,
      handle: handle,
      pic: pic,
      desc: desc
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    const r = await fetch("http://localhost:3000/api/add", requestOptions)
    const result = await r.json()

    if (result.success) {
      toast.success(result.message)
      setLinks([{ link: "", linktext: "" }])
      setpic("")
      sethandle("")
    } else {
      toast.error(result.message)
    }
  }

return (

  <div className='bg-[rgb(34,90,192)] min-h-screen grid grid-cols-1 lg:grid-cols-2 overflow-x-hidden'>

    {/* Left Section */}
    <div className="flex flex-col justify-start lg:justify-center px-6 pt-32 pb-16 text-gray-900">

      <div className='flex flex-col gap-8 w-full max-w-xl mx-auto'>

        <h1 className='text-3xl md:text-4xl xl:text-5xl font-bold text-center lg:text-left'>
          Create your Bittree
        </h1>

      
        <div>
          <h2 className='text-xl md:text-2xl font-semibold'>
            Step 1: Claim your Handle
          </h2>
          <div className='mt-3'>
            <input
              value={handle || ""}
              onChange={e => sethandle(e.target.value)}
              type="text"
              placeholder='Choose your Handle'
              className='w-full bg-white px-4 py-3 focus:outline-blue-700 rounded-3xl'
            />
          </div>
        </div>

     
        <div>
          <h2 className='text-xl md:text-2xl font-semibold'>
            Step 2: Add your Links
          </h2>

          {links && links.map((item, index) => (
            <div className='mt-3 flex flex-col md:flex-row gap-3' key={index}>
              <input
                value={item.linktext || ""}
                onChange={e => handlechange(index, item.link, e.target.value)}
                type="text"
                placeholder='Enter link text'
                className='w-full bg-white px-4 py-3 focus:outline-blue-700 rounded-3xl'
              />
              <input
                value={item.link || ""}
                onChange={e => handlechange(index, e.target.value, item.linktext)}
                type="text"
                placeholder='Enter link'
                className='w-full bg-white px-4 py-3 focus:outline-blue-700 rounded-3xl'
              />
            </div>
          ))}

          <button
            onClick={addLink}
            className='mt-4 py-2 px-6 rounded-3xl bg-gray-900 text-white font-bold w-fit'
          >
            + Add Link
          </button>
        </div>

        <div>
          <h2 className='text-xl md:text-2xl font-semibold'>
            Step 3: Add profile pic and Description
          </h2>

          <div className='mt-3 flex flex-col gap-3'>
            <input
              value={pic || ""}
              onChange={e => setpic(e.target.value)}
              type="text"
              placeholder='Enter link to your picture'
              className='w-full bg-white px-4 py-3 focus:outline-blue-700 rounded-3xl'
            />

            <input
              value={desc || ""}
              onChange={e => setdesc(e.target.value)}
              type="text"
              placeholder='Enter description'
              className='w-full bg-white px-4 py-3 focus:outline-blue-700 rounded-3xl'
            />

            <button
              disabled={pic == "" || handle == "" || links[0]?.linktext == ""}
              onClick={sumbitLinks}
              className='disabled:bg-slate-500 mt-4 py-2 px-6 rounded-3xl w-fit bg-gray-900 text-white font-bold'
            >
              Create your Bitlink
            </button>
          </div>
        </div>

      </div>
    </div>

   
    <div className="hidden lg:flex w-full justify-center items-center">
      <img
        src="/generate.webp"
        className="max-h-[105vh] w-auto object-contain"
        alt="Generate your links"
      />
    </div>

    <ToastContainer
      position="top-right"
      autoClose={3000}
      theme="colored"
    />
  </div>
)
}

export default Generate