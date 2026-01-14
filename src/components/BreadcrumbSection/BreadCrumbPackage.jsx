// import React from 'react'
// import { FaAngleDoubleRight } from "react-icons/fa";

// function BreadCrumbPackage() {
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
//         <h1 className="text-6xl font-bold">Packages</h1>

//         <ul className="flex justify-center  items-center gap-3 mt-3 text-white/90">
//           <li>
//             <a href="/" className="hover:text-orange-400 text-2xl text-[#fd7e14] transition">
//               Home
//             </a>
//           </li>

//           <li>
//             <FaAngleDoubleRight />
//           </li>

//           <li className='text-2xl'>Packages</li>
//         </ul>
//       </div>
//     </section>
//     </div>
//   )
// }

// export default BreadCrumbPackage















import React from 'react'
import { FaAngleDoubleRight } from "react-icons/fa";

function BreadCrumbPackage() {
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
          <h1 className="text-6xl font-bold breadcrumb-title">Packages</h1>

          <ul className="flex justify-center items-center gap-3 mt-3 text-white/90 breadcrumb-list">
            <li>
              <a href="/" className="hover:text-orange-400 text-2xl text-[#fd7e14] transition">
                Home
              </a>
            </li>

            <li>
              <FaAngleDoubleRight />
            </li>

            <li className='text-2xl'>Packages</li>
          </ul>
        </div>
      </section>

      {/* Custom Media Queries */}
      <style>
        {`
          /* Mobile-L (425px) */
          @media (max-width: 425px) {
            .breadcrumb-title {
              font-size: 3rem; /* smaller h1 */
            }
            .breadcrumb-list li {
              font-size: 1.25rem; /* smaller breadcrumb text */
            }
            section {
              height: 280px;
            }
          }

          /* Mobile-M (375px) */
          @media (max-width: 375px) {
            .breadcrumb-title {
              font-size: 2.5rem;
            }
            .breadcrumb-list li {
              font-size: 1.1rem;
            }
            section {
              height: 250px;
            }
          }

          /* Mobile-S (320px) */
          @media (max-width: 320px) {
            .breadcrumb-title {
              font-size: 2rem;
            }
            .breadcrumb-list li {
              font-size: 1rem;
            }
            section {
              height: 220px;
            }
          }
        `}
      </style>
    </div>
  )
}

export default BreadCrumbPackage;
