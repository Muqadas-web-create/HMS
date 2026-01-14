  import React from "react";
import { FaAngleDoubleRight } from "react-icons/fa";
function BreadcrumbSection({ title = "Services" }) {
  return (
    <div>

    <section
      className="relative  flex items-center h-[330px] bg-center bg-cover"
      style={{
        backgroundImage: `url('https://php82.kreativdev.com/hotelia/demo/assets/img/1630136019.jpg')`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#0F172Bc2] z-0"></div>

      <div className="container mx-auto relative z-10 text-center text-white">
        <h1 className="lg:text-7xl font-bold">{title}</h1>

        <ul className="flex justify-center items-center space-x-2 mt-4 text-lg">
          <li>
            <a href="https://php82.kreativdev.com/hotelia/demo" className="hover:text-yellow-400  text-yellow-400 text-2xl">
              Home
            </a>
          </li>
          <li>
            <FaAngleDoubleRight />
          </li>
          <li className="text-2xl">{title}</li>
        </ul>
      </div>
    </section>
  
    </div>
  )
}

export default BreadcrumbSection