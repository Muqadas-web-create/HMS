// import { Link } from "react-router-dom";
// import { IoIosArrowForward } from "react-icons/io";

// export default function SportsNGamingDetailPage() {
//   const services = [
//     { title: "Food & Restaurant", link: "/services/food" },
//     { title: "Spa & Fitness", link: "/services/spaNfitness" },
//     { title: "Sports & Gaming", link: "/services/sportsNGaming" },
//     { title: "Event & Party", link: "/services/events" },
//     { title: "GYM & Yoga", link: "/services/gym" },
//   ];

//   return (
//     <section className="pt-[130px] pb-[130px]">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

//    {/* LEFT SIDEBAR */}
//   <div className="lg:col-span-4 lg:-mt-6 -mr-8">
//   <div className="p-6">
//    <h4 className="text-2xl font-bold mb-7 relative text-center inline-block">
//   More Services
//   <span className="absolute left-1/2  -translate-x-1/2 bottom-[-8px] flex items-center w-full justify-between px-10">
//     {/* Left Line */}
//     <span className="h-[3px] w-12 bg-[#fd7e14]"></span>
//     {/* Gap (center cut) */}
//     <span className="w-6"></span>
//     {/* Right Line */}
//     <span className="h-[3px] w-12 bg-[#fd7e14]"></span>
//   </span>
// </h4>

//     <ul className="space-y-4">
//       {services.map((item, index) => (
//         <li key={index} className="relative">
          
//           {/* Input */}
//           <input
//             type="text"
//             value={item.title}
//             readOnly
//             className="
//               w-full 
//               px-10 py-4 
//               pr-10
//               text-[#6c757d]
//               font-medium
//               border border-[#c7d1da]
//               focus:outline-none
//               cursor-pointer
//               hover:bg-[#FEA116] hover:text-white
//               transition
//             "
//           />

//           {/* Icon inside input */}
//           <IoIosArrowForward 
//             className="
//               absolute 
//               right-3 
//               top-1/2 
//               -translate-y-1/2 
//               text-gray-500 
//               pointer-events-none
//             "
//           />

//         </li>
//       ))}
//     </ul>
//   </div>
// </div>

//           {/* RIGHT CONTENT */}
//           <div className="lg:col-span-8">
//             <div>
//               <h2 className="text-4xl font-bold text-[#0F172B] mb-4">
//                 SportsNGamingDetailPage              </h2>

//               <p className="text-gray-600 mb-4">
//                 Great explorer of the truth the ter-blde human happiness one
//                 reject
//               </p>

//               <p className="text-gray-600 leading-7 text-justify">
//                 Contrary to popular belief, Lorem Ipsum is not simply random
//                 text. It has roots in a piece of classical Latin literature from
//                 45 BC, making it over 2000 years old. Richard McClintock, a
//                 Latin professor at Hampden-Sydney College in Virginia, looked up
//                 one of the more obscure Latin words, consectetur, from a Lorem
//                 Ipsum passage, and going through the cites of the word in
//                 classical literature, discovered the undoubtable source. Lorem
//                 Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus
//                 Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero,
//                 written in 45 BC. This book is a treatise on the theory of
//                 ethics, very popular during the Renaissance. The first line of
//                 Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line
//                 in section 1.10.32.
//               </p>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }









// import { Link } from "react-router-dom";
// import { IoIosArrowForward } from "react-icons/io";
// import { useState, useEffect } from "react";

// const IMAGE_BASE_URL = "https://hms.itscripto.com/uploads/services/";

// export default function () {
//   const [sports, setSports] = useState(null);

//   const services = [
//     { title: "Food & Restaurant", link: "/services/food" },
//     { title: "Spa & Fitness", link: "/services/spaNfitness" },
//     { title: "Sports & Gaming", link: "/services/sportsNGaming" },
//     { title: "Event & Party", link: "/services/eventNParty" },
//     { title: "GYM & Yoga", link: "/services/gymNYoga" },
//     { title: "Rooms N Appartment", link: "/services/roomsNAppartment" },
//   ];

//   useEffect(() => {
//     fetch("https://hms.itscripto.com/api/services/4")
//       .then((res) => res.json())
//       .then((result) => {
//         setSports(result.data);
//         console.log("sports data:",result.data);
//       })
//       .catch((err) => console.log("API ERROR:", err));
//   }, []);

//   return (
//     <section className="pt-[130px] pb-[130px]">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

//           {/* LEFT SIDEBAR */}
//           <div className="lg:col-span-4">
//             <div className="p-6">
//               <h4 className="text-2xl font-bold mb-7 text-center relative inline-block">
//                 More Services
//                 <span className="absolute left-1/2 -translate-x-1/2 bottom-[-8px] flex items-center w-full justify-between px-10">
//                   <span className="h-[3px] w-12 bg-[#fd7e14]"></span>
//                   <span className="w-6"></span>
//                   <span className="h-[3px] w-12 bg-[#fd7e14]"></span>
//                 </span>
//               </h4>

//               <ul className="space-y-4">
//                 {services.map((item, index) => (
//                   <li key={index} className="relative">
//                     <Link
//                       to={item.link}
//                       className="
//                         block w-full px-10 py-4
//                         text-[#6c757d] font-medium
//                         border border-[#c7d1da]
//                         hover:bg-[#FEA116] hover:text-white
//                         transition
//                       "
//                     >
//                       {item.title}
//                     </Link>

//                     <IoIosArrowForward
//                       className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
//                     />
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           {/* RIGHT CONTENT */}
//           {sports && (
//             <div className="lg:col-span-8">
             

//               <h2 className="text-4xl font-bold text-[#0F172B] mb-4">
//                 {sports.heading}
//               </h2>

//               <p className="text-gray-600 leading-7 text-justify whitespace-pre-line">
//                 {sports.description}
//               </p>
//             </div>
//           )}

//         </div>
//       </div>
//     </section>
//   );
// }










// import { Link } from "react-router-dom";
// import { IoIosArrowForward } from "react-icons/io";
// import { useState, useEffect } from "react";

// export default function SportsNGaming() {
//   const [sports, setSports] = useState(null);
//   const [sidebarServices, setSidebarServices] = useState([]);

//   /* ===============================
//      Sidebar Services Config
//      =============================== */
//   const servicesConfig = [
//     { apiId: 2, link: "/services/food" },
//     { apiId: 3, link: "/services/spaNfitness" },
//     { apiId: 4, link: "/services/sportsNGaming" }, // CURRENT
//     { apiId: 5, link: "/services/eventNParty" },
//     { apiId: 6, link: "/services/gymNYoga" },
//     { apiId: 1, link: "/services/roomsNAppartment" },
//   ];

//   /* ===============================
//      RIGHT CONTENT (Sports & Gaming)
//      =============================== */
//   useEffect(() => {
//     fetch("https://hms.itscripto.com/api/services/4")
//       .then(res => res.json())
//       .then(result => {
//         if (result.success) {
//           setSports(result.data);
//           console.log("Sports & Gaming data:", result.data);
//           console.log("Sports heading:", result.data.heading);
//         }
//       })
//       .catch(err => console.log("API ERROR:", err));
//   }, []);

//   /* ===============================
//      LEFT SIDEBAR (ALL SERVICES)
//      =============================== */
//   useEffect(() => {
//     const fetchSidebarServices = async () => {
//       const data = await Promise.all(
//         servicesConfig.map(async (service) => {
//           try {
//             const res = await fetch(
//               `https://hms.itscripto.com/api/services/${service.apiId}`
//             );
//             const result = await res.json();

//             console.log(
//               `Sidebar heading (ID ${service.apiId}):`,
//               result?.data?.heading
//             );

//             return {
//               ...service,
//               heading: result?.data?.heading || "Rooms and Appartment",
//             };
//           } catch {
//             return { ...service, heading: "Rooms and Appartment" };
//           }
//         })
//       );

//       setSidebarServices(data);
//     };

//     fetchSidebarServices();
//   }, []);

//   /* ===============================
//      DEBUG: PRINT ALL HEADINGS
//      =============================== */
//   useEffect(() => {
//     if (sidebarServices.length > 0) {
//       console.log("ALL SIDEBAR HEADINGS:");
//       sidebarServices.forEach(item =>
//         console.log(item.heading)
//       );
//     }
//   }, [sidebarServices]);

//   return (
//     <section className="pt-[130px] pb-[130px]">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

//           {/* LEFT SIDEBAR */}
//           <div className="lg:col-span-4">
//             <div className="p-6">
//               <h4 className="text-2xl font-bold mb-7 text-center">
//                 More Services
//               </h4>

//               <ul className="space-y-4">
//                 {sidebarServices
//                                   .filter(item => item.heading) // sirf woh items jinke heading hain
// .map((item, index) => (
                  
//                   <li key={index} className="relative">
//                     <Link
//                       to={item.link}
//                       className="
//                         block w-full px-10 py-4
//                         text-[#6c757d] font-medium
//                         border border-[#c7d1da]
//                         hover:bg-[#FEA116] hover:text-white
//                         transition
//                       "
//                     >
//                       {item.heading}
//                     </Link>

//                     <IoIosArrowForward className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           {/* RIGHT CONTENT */}
//           {sports && (
//             <div className="lg:col-span-8">
//               <h2 className="text-4xl font-bold text-[#0F172B] mb-4">
//                 {sports.heading}
//               </h2>

//               <p className="text-gray-600 leading-7 text-justify whitespace-pre-line">
//                 {sports.description}
//               </p>
//             </div>
//           )}

//         </div>
//       </div>
//     </section>
//   );
// }
import { Link, useLocation } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";
import { useState, useEffect } from "react";

export default function SportsNGaming() {
  const [sports, setSports] = useState(null);
  const [sidebarServices, setSidebarServices] = useState([]);
  const location = useLocation(); // ✅ Current URL track kare

  const servicesConfig = [
    { apiId: 2, link: "/services/food" },
    { apiId: 3, link: "/services/spaNfitness" },
    { apiId: 4, link: "/services/sportsNGaming" }, // CURRENT
    { apiId: 5, link: "/services/eventNParty" },
    { apiId: 6, link: "/services/gymNYoga" },
    { apiId: 1, link: "/services/roomsNAppartment" },
  ];

  // RIGHT CONTENT
  useEffect(() => {
    fetch("https://hms.itscripto.com/api/services/4")
      .then(res => res.json())
      .then(result => {
        if (result.success) setSports(result.data);
      })
      .catch(err => console.log("API ERROR:", err));
  }, []);

  // LEFT SIDEBAR
  useEffect(() => {
    const fetchSidebarServices = async () => {
      const data = await Promise.all(
        servicesConfig.map(async (service) => {
          try {
            const res = await fetch(`https://hms.itscripto.com/api/services/${service.apiId}`);
            const result = await res.json();
            return {
              ...service,
              heading: result?.data?.heading || "Rooms and Appartment",
            };
          } catch {
            return { ...service, heading: "Rooms and Appartment" };
          }
        })
      );
      setSidebarServices(data);
    };
    fetchSidebarServices();
  }, []);

  return (
    <section className="pt-[130px] pb-[130px]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* LEFT SIDEBAR */}
          <div className="lg:col-span-4">
            <div className="p-6">
              {/* <h4 className="text-2xl font-bold mb-7 text-center">More Services</h4> */}
              <h4 className="text-2xl font-bold mb-7 text-center relative inline-block">
                More Services
                <span className="absolute left-1/2 -translate-x-1/2 bottom-[-8px] flex items-center w-full justify-between px-10">
                  <span className="h-[3px] w-12 bg-[#fd7e14]"></span>
                  <span className="w-6"></span>
                  <span className="h-[3px] w-12 bg-[#fd7e14]"></span>
                </span>
              </h4>
              <ul className="space-y-4">
                {sidebarServices
                  .filter(item => item.heading)
                  .map((item, index) => {
                    const isSelected = location.pathname === item.link; 
                    
                    return (
                      <li key={index} className="relative">
                        <Link
                          to={item.link}
                          className={`block w-full px-10 py-4 font-medium border transition
                            ${isSelected
                              ? "bg-blue-200 text-blue-800"  
                              : "text-[#6c757d] hover:bg-[#FEA116] hover:text-white"}`}
                        >
                          {item.heading}
                        </Link>

                        <IoIosArrowForward className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
                      </li>
                    );
                  })}
              </ul>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          {sports && (
            <div className="lg:col-span-8">
              <h2 className="text-4xl font-bold text-[#0F172B] mb-4">{sports.heading}</h2>
              <p className="text-gray-600 leading-7 text-justify whitespace-pre-line">{sports.description}</p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
