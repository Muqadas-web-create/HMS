// import React from "react";
// import { FaSwimmer, FaShieldAlt } from "react-icons/fa";
// import { FaCalendarAlt, FaStar } from "react-icons/fa";

// const WhyChooseUs = () => {
//   return (
//     <section className="bg-[#f1f8ff] py-32">
//       <div className="container mx-auto px-4">
//         <div className="grid md:grid-cols-2 gap-10 items-center">

//           {/* LEFT CONTENT */}
//           <div className="md:pl-10 lg:ml-7 mb-8 pt-6">
//             {/* <span className="text-[#FEA116] font-semibold  tracking-wide inline-block border-l-4 border-[#FEA116] pl-3">
//               Why Choose Us
//             </span> */}
//            <div className="flex items-center pt-4">
//            <div className="w-10 h-[2px] bg-[#FEA116] mr-3"></div> {/* Line on left */}
//           <span className="text-[#FEA116]  ml-1 pb-2 font-extrabold text-xl tracking-wide">
//           Why Choose Us
//         </span>
//         </div>
//             <h1 className="lg:text-5xl md:text-4xl text-nowrap ml-12 font-extrabold text-[#0F172B] mt-3 leading-snug">
//               We Care You & We <br />Feel What’s Needs <br /> For Good Living
//             </h1>

//             <ul className="mt-10 pl-8 space-y-12">
//               {/* CARD 1 */}
//               <li className="flex gap-5 items-start p-5  transition">
//                 <div className="w-14 h-14 px-4 flex items-center justify-center bg-[#FEA116] text-white text-2xl rounded-full">
//                   <FaSwimmer />
//                 </div>
//                 <div>
//                   <h4 className="text-2xl font-extrabold text-[#0F172B]">
//                     Relax Living
//                   </h4>
//                   <p className="text-gray-600 pt-3">
//                  Dreat explorer of the truth, the master-builder of human happines one rejects, dislikes avoids        
//               </p>
//                 </div>
//               </li>

//               {/* CARD 2 */}
//               <li className="flex gap-5 items-start p-5   transition">
//                 <div className="w-14 h-14 flex px-4 items-center justify-center bg-[#FEA116] text-white text-2xl rounded-full">
//                   <FaShieldAlt />
//                 </div>
//                 <div>
//                   <h4 className="text-2xl font-extrabold text-[#0F172B]">
//                     High Security System
//                   </h4>
//                   <p className="text-gray-600 pt-3">
//                 Procure him some great pleasure. To take a trivial example, which of us ever undertakes labor   
//                </p>
//                 </div>
//               </li>

//               {/* CARD 3 */}
//               <li className="flex gap-5 items-start p-5  transition">
//                 <div className="w-14 h-14 px-4 flex items-center justify-center bg-[#FEA116] text-white text-2xl rounded-full">
//                   <FaCalendarAlt />
//                 </div>
//                 <div>
//                   <h4 className="text-2xl font-extrabold text-[#0F172B]">
//                     Such Events & Party
//                   </h4>
//                   <p className="text-gray-600 pt-3">
//                 Libero tempore, cum soluta nobis est eligenoptio cumque nihil impedit quo minus id quod           
//                    </p>
//                 </div>
//               </li>
//             </ul>
//           </div>

//           {/* RIGHT IMAGE */}
//           <div className="relative">
//             <img
//               src="https://php82.kreativdev.com/hotelia/demo/assets/img/facility_section/1623656923.jpg"
//               alt="feature"
//               className="w-full "
//             />

//             {/* FLOATING BADGE */}
//             <div className="absolute top-6 left-6 bg-[#FEA116] text-white px-6 py-4 rounded-2xl flex items-center gap-3 shadow-lg">
//               <FaStar className="text-3xl" />
//               <p className="text-lg font-semibold">Popular Features</p>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default WhyChooseUs;



import React, { useState, useEffect } from "react";
import { FaSwimmer, FaShieldAlt, FaCalendarAlt, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const WhyChooseUs = () => {
  const [breadCrumb, setBreadCrumb] = useState(null);

  useEffect(() => {
    fetch("https://hms.itscripto.com/public/api/choose-us")
      .then((res) => res.json())
      .then((result) => {
        setBreadCrumb(result);
        console.log("API DATA:", result);
      })
      .catch((err) => console.log("API ERROR:", err));
  }, []);

  return (
    <section className="bg-[#f1f8ff] py-20 md:py-28 lg:py-32">
      {breadCrumb && (
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

            {/* LEFT CONTENT */}
            <div className="md:pl-4 lg:pl-10 md:text-center">

              {/* Section Title */}
              <div className="flex items-center pt-2 md:justify-center ">
                <div className="w-10 h-[2px] bg-[#FEA116] mr-3"></div>
                <span className="text-[#FEA116] font-extrabold text-lg md:text-xl tracking-wide">
                  {breadCrumb.heading}
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-[#0F172B] font-extrabold mt-4 leading-snug
                text-3xl sm:text-4xl md:text-4xl lg:text-3xl md:text-center">
                {breadCrumb.mainHeading}
              </h1>

              {/* FEATURES LIST */}
              <ul className="mt-10 space-y-10">
                
                {/* CARD 1 */}
                <li className="flex gap-5 items-start py-4 px-3 sm:py-4">
                  <div className="pt-5">
                  <div className="w-16 h-16 flex items-center  justify-center bg-[#FEA116] text-white text-2xl rounded-full">
                    <FaSwimmer />
                  </div>
                  </div>
                  <div>
                    <h4 className="text-3xl sm:text-2xl flex justify-start font-extrabold text-[#0F172B]">
                      {breadCrumb.feature_heading1}
                    </h4>
                    <p className="text-gray-600  text-left text-xl   pt-4 text-[15px] sm:text-[16px]">
                      {breadCrumb.feature_description1}
                    </p>
                  </div>
                </li>

                {/* CARD 2 */}
                <li className="flex gap-5 items-start p-2 sm:p-4">
                  <div className="pt-5">
                  <div className="w-16 h-16 flex items-center justify-center bg-[#FEA116] text-white text-2xl rounded-full">
                    <FaShieldAlt />
                  </div>
                  </div>
                  <div>
                    <h4 className="text-3xl flex justify-start sm:text-2xl font-extrabold text-[#0F172B]">
                      {breadCrumb.feature_heading2}
                    </h4>
                    <p className="text-gray-600 pt-4  text-xl text-left flex justify-start  text-[15px] sm:text-[16px]">
                      {breadCrumb.feature_description2}
                    </p>
                  </div>
                </li>

                {/* CARD 3 */}

                <li className="flex gap-5 items-start p-2 sm:p-4">
                  <div className="pt-5">
                  <div className="w-16 h-16 flex items-center justify-center bg-[#FEA116] text-white text-2xl rounded-full">
                    <FaCalendarAlt />
                  </div>
                  </div>
                  <div>
                    <h4 className="text-3xl flex justify-start sm:text-2xl font-extrabold text-[#0F172B]">
                      {breadCrumb.feature_heading3}
                    </h4>
                    <p className="text-gray-600  text-xl  text-left flex justify-start pt-4 text-[15px] sm:text-[16px]">
                      {breadCrumb.feature_description3}
                    </p>
                  </div>
                </li>

              </ul>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative mt-12 md:mt-0">
              <img
                src={`https://hms.itscripto.com/public/${breadCrumb.image}`}
                alt="feature"
                className="w-full rounded-lg object-cover"
              />

              <div className="absolute top-4 left-4 bg-[#FEA116] text-white px-5 py-3 rounded-2xl flex items-center gap-3 shadow-lg">
                <FaStar className="text-2xl" />
                <p className="text-lg font-semibold">Popular Features</p>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

export default WhyChooseUs;
