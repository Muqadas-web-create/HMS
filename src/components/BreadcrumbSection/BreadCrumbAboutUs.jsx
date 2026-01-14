// import React from 'react'
// import { FaAngleDoubleRight } from "react-icons/fa";

// function BreadCrumbAboutUs() {
//   return (
//     <div>
//     <section
//       className="
//         relative 
//         flex 
//         items-center 
//         bg-center bg-cover
//         h-[330px]
//       "
//       style={{
//         backgroundImage:
//           "url('https://php82.kreativdev.com/hotelia/demo/assets/img/1630136019.jpg')",
//       }}
//     >
//       <div className="absolute inset-0 bg-[#0F172B]/80"></div>

//       <div className="container mx-auto relative z-10 text-center text-white">
//         <h1 className="text-6xl font-bold">About US</h1>

//         <ul className="flex justify-center  items-center gap-3 mt-3 text-white/90">
//           <li>
//             <a href="/" className="hover:text-orange-400 text-2xl text-[#fd7e14] transition">
//               Home
//             </a>
//           </li>

//           <li>
//             <FaAngleDoubleRight />
//           </li>

//           <li className='text-2xl'>About US</li>
//         </ul>
//       </div>
//     </section>
//     </div>
//   )
// }

// export default BreadCrumbAboutUs



import React from 'react';
import { FaAngleDoubleRight } from "react-icons/fa";

function BreadCrumbAboutUs() {
  return (
    <div>
      <section
        className="
          relative 
          flex 
          items-center 
          justify-center
          bg-center bg-cover
          h-[330px] 
          sm:h-[280px] 
          xs:h-[250px]
        "
        style={{
          backgroundImage:
            "url('https://php82.kreativdev.com/hotelia/demo/assets/img/1630136019.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#0F172B]/80"></div>

        <div className="container mx-auto relative z-10 text-center text-white px-4">
          {/* Title */}
          <h1 className="text-6xl sm:text-5xl xs:text-3xl font-bold">
            About US
          </h1>

          {/* Breadcrumb */}
          <ul className="flex justify-center items-center gap-3 mt-3 text-white/90 text-xl sm:text-lg xs:text-base">
            <li>
              <a 
                href="/" 
                className="hover:text-orange-400 text-[#fd7e14] transition"
              >
                Home
              </a>
            </li>
            <li>
              <FaAngleDoubleRight />
            </li>
            <li>About US</li>
          </ul>
        </div>
      </section>

      <style>
        {`
          @media (max-width: 425px) {
            .xs\\:text-base { font-size: 14px; }
            .xs\\:h-[250px] { height: 250px; }
          }
          @media (max-width: 375px) {
            .sm\\:text-lg { font-size: 16px; }
            .sm\\:h-[280px] { height: 280px; }
          }
          @media (max-width: 320px) {
            .text-6xl { font-size: 22px; }
          }
        `}
      </style>
    </div>
  );
}

export default BreadCrumbAboutUs;
