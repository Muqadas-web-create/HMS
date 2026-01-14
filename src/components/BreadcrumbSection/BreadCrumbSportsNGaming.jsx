import React from 'react'
import { FaAngleDoubleRight } from "react-icons/fa";

function BreadCrumbSportsNGaming() {
  return (
    <section
      className="
        relative 
        flex 
        items-center 
        bg-center bg-cover
        h-[230px]        /* mobile height */
        md:h-[280px]     /* tablet */
        lg:h-[330px]     /* desktop */
      "
      style={{
        backgroundImage:
          "url('https://php82.kreativdev.com/hotelia/demo/assets/img/1630136019.jpg')",
      }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-[#0F172B]/80"></div>

      <div className="container mx-auto px-4 relative z-10 text-center text-white">
        
        {/* Title */}
        <h1 className="
          font-bold 
          text-4xl    /* mobile */
          md:text-5xl /* tablet */
          lg:text-6xl /* desktop */
        ">
       Sports & Gaming     
          </h1>

        {/* Breadcrumb */}
        <ul className="
          flex justify-center items-center gap-2 md:gap-3 mt-2 md:mt-3 
          text-white/90
        ">
          <li>
            <a 
              href="/" 
              className="
                transition 
                text-lg md:text-xl    /* responsive size */
                hover:text-orange-400 text-[#fd7e14]
              "
            >
              Home
            </a>
          </li>

          <li className="text-lg md:text-xl">
            <FaAngleDoubleRight />
          </li>

          <li className="text-lg md:text-2xl">
            Services Details
          </li>
        </ul>

      </div>
    </section>
  )
}

export default BreadCrumbSportsNGaming
























