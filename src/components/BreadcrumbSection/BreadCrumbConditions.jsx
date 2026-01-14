import React from 'react'
import { FaAngleDoubleRight } from "react-icons/fa";

function BreadCrumbConditions() {
  return (
    <div>
    <section
      className="
        relative 
        flex 
        items-center 
        bg-center bg-cover
        h-[330px]
      "
      style={{
        backgroundImage:
          "url('https://php82.kreativdev.com/hotelia/demo/assets/img/1630136019.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-[#0F172B]/80"></div>

      <div className="container mx-auto relative z-10 text-center text-white">
        <h1 className="text-6xl font-bold">Terms & Conditions</h1>

        <ul className="flex justify-center  items-center gap-3 mt-3 text-white/90">
          <li>
            <a href="/" className="hover:text-orange-400 text-2xl text-[#fd7e14] transition">
              Home
            </a>
          </li>

          <li>
            <FaAngleDoubleRight />
          </li>

          <li className='text-2xl'>Terms & Conditions</li>
        </ul>
      </div>
    </section>
    </div>
  )
}

export default BreadCrumbConditions