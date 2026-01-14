// import React from "react";

// // Clean, Elegant, Modern About Us Section (React + Tailwind)
// export default function AboutUsContent() {
//   return (
//     <section className="py-20 bg-gray-50">
//       <div className="max-w-6xl mx-auto px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl font-bold text-gray-800 mb-4 relative inline-block">
//             About Us
//             <span className="block w-20 h-1 bg-amber-500 mx-auto mt-2 rounded-full"></span>
//           </h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             We provide clean, modern and elegant designs crafted for the best user experience.
//           </p>
//         </div>

//         <div className="bg-white px-28  py-10 shadow-2xl md:p-14 border border-gray-100 grid md:grid-cols-2 gap-10">
//           {/* Left side image */}
//           <div className="flex justify-center items-center">
//             <img
//               src="https://www.ue-germany.com/uploads/sites/9/2023/11/hotel-management-dual-subimage-960x540-1.jpeg?w=920&h=540&crop=1"
//               alt="About Illustration"
//               className="w-[800px] h-[600px] object-cover hover:scale-105 transition duration-500"
//             />
//           </div>

//           {/* Right content */}
//           <div className="flex flex-col justify-center">
//             <h3 className="text-3xl font-semibold text-gray-800 mb-4">Why Choose Us?</h3>

//             <p className="text-gray-600 leading-relaxed mb-4 text-justify">
//               There are many variations of Lorem Ipsum available, but most versions have been altered in some form—either with injected humour or randomised words that don't look believable. We ensure clean, meaningful, and professional content.
//             </p>

//             <p className="text-gray-600 leading-relaxed text-justify">
//               Using a carefully curated set of 200+ Latin words combined with model sentence structures, our generated text remains free from repetition, humour inserts, or anything unprofessional.
//             </p>

          
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }
// import React from "react";
// import { Link } from "react-router-dom";

// export default function AboutUsContent() {
//   return (
//     <section className="py-20 bg-gray-50">
//       <div className="max-w-6xl mx-auto px-6 lg:px-8">
//         {/* Section Header */}
//         <div className="text-center mb-12">
//           <h2 className="text-4xl font-bold text-gray-800 mb-4 relative inline-block">
//             About Us
//             <span className="block w-20 h-1 bg-amber-500 mx-auto mt-2 rounded-full"></span>
//           </h2>
//           <p className="text-gray-600 max-w-2xl mx-auto text-base">
//             We provide clean, modern and elegant designs crafted for the best user experience.
//           </p>
//         </div>

//         {/* Content Grid */}
//         <div className="bg-white px-10 py-10 md:p-14 shadow-2xl border border-gray-100 grid md:grid-cols-2 gap-10">
//           {/* Left side image */}
//           <div className="flex justify-center items-center">
//             <img
//               src="https://www.ue-germany.com/uploads/sites/9/2023/11/hotel-management-dual-subimage-960x540-1.jpeg?w=920&h=540&crop=1"
//               alt="About Illustration"
//               className="object-cover hover:scale-105 transition duration-500"
//               id="aboutImage"
//             />
//           </div>

//           {/* Right content */}
//           <div className="flex flex-col justify-center">
//             <h3 className="text-3xl  font-semibold text-gray-800 mb-4" id="aboutTitle">Why Choose Us?</h3>

//             <p className="text-gray-600 text-sm leading-relaxed mb-4 text-justify" id="aboutText">
//               There are many variations of Lorem Ipsum available, but most versions have been altered in some form—either with injected humour or randomised words that don't look believable. We ensure clean, meaningful, and professional content.
//             </p>

//             <p className="text-gray-600 text-sm leading-relaxed text-justify" id="aboutText2">
//               Using a carefully curated set of 200+ Latin words combined with model sentence structures, our generated text remains free from repetition, humour inserts, or anything unprofessional.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Custom Media Queries */}
//       <style>
//         {`
//           /* Small devices - 425px and below */
//           @media (max-width: 425px) {
//             #aboutImage {
//               width: 300px;
//               height: 200px;
//             }
//             #aboutTitle {
//               font-size: 20px;
//             }
//             #aboutText, #aboutText2 {
//               font-size: 14px;
//             }
//           }

//           /* Extra small devices - 375px and below */
//           @media (max-width: 375px) {
//             #aboutImage {
//               width: 250px;
//               height: 160px;
//             }
//             #aboutTitle {
//               font-size: 18px;
//             }
//             #aboutText, #aboutText2 {
//               font-size: 13px;
//             }
//           }

//           /* Tiny devices - 320px and below */
//           @media (max-width: 320px) {
//             #aboutImage {
//               width: 220px;
//               height: 140px;
//             }
//             #aboutTitle {
//               font-size: 16px;
//             }
//             #aboutText, #aboutText2 {
//               font-size: 12px;
//             }
//           }
//         `}
//       </style>
//     </section>
//   );
// }

import React, { useEffect, useState } from "react";

export default function AboutUsContent() {
  const [aboutData, setAboutData] = useState(null);

  useEffect(() => {
    fetch("https://hms.itscripto.com/api/about-usPage")
      .then((res) => res.json())
      .then((result) => {
        setAboutData(result.data);
        console.log("About us data:", result.data);
      })
      .catch((err) => console.log("API ERROR:", err));
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      {aboutData && (
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4 relative inline-block">
              {aboutData.heading}
              <span className="block w-20 h-1 bg-amber-500 mx-auto mt-2 rounded-full"></span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide clean, modern and elegant designs crafted for the best user experience.
            </p>
          </div>

          {/* Content Grid */}
          <div className="bg-white px-28 py-10 shadow-2xl md:p-14 border border-gray-100 grid md:grid-cols-2 gap-10">
            {/* Left side image */}
            <div className="flex justify-center items-center">
              <img
                src={`https://hms.itscripto.com/uploads/about/${aboutData.image}`}
                //  src="https://www.ue-germany.com/uploads/sites/9/2023/11/hotel-management-dual-subimage-960x540-1.jpeg?w=920&h=540&crop=1"
                alt="About"
                className="w-[800px] h-[600px] object-cover hover:scale-105 transition duration-500"
                id="aboutImage"
              />
            </div>

            {/* Right content */}
            <div className="flex flex-col justify-center">
              <h3 className="text-3xl font-semibold text-gray-800 mb-4" id="aboutTitle">
                {aboutData.heading}
              </h3>

              <p
                className="text-gray-600 leading-relaxed mb-4 text-justify"
                id="aboutText"
              >
                {aboutData.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Custom Media Queries */}
      <style>
        {`
        @media (max-width: 425px) {
          #aboutImage { width: 300px; height: 200px; }
          #aboutTitle { font-size: 20px; }
          #aboutText { font-size: 14px; }
        }
        @media (max-width: 375px) {
          #aboutImage { width: 250px; height: 160px; }
          #aboutTitle { font-size: 18px; }
          #aboutText { font-size: 13px; }
        }
        @media (max-width: 320px) {
          #aboutImage { width: 220px; height: 140px; }
          #aboutTitle { font-size: 16px; }
          #aboutText { font-size: 12px; }
        }
      `}
      </style>
    </section>
  );
}
