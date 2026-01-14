// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   FaBuilding,
//   FaLemon,
//   FaHiking,
//   FaHeadset,
//   FaCalendarAlt,
//   FaDumbbell,
//   FaLongArrowAltRight,
// } from "react-icons/fa";
// import React, { useState, useEffect } from "react";

// const OurServices = () => {
//   const [activeId, setActiveId] = useState(null);
// const [servicesCards, setServicesCards] = useState([]);
//   useEffect(() => {
//     fetch("https://hms.itscripto.com/api/services")
//       .then((res) => res.json())
//       .then((result) => {
//         setServicesCards(result.data || []);
//         console.log("services cards", result.data);
//       })
//       .catch((err) => console.log("API ERROR:", err));
//   }, []);


//   const services = [
//     {
//       id: 1,
//       icon: <FaBuilding className="text-7xl mx-auto" />,
//       title: "Rooms & Apartment",
//       desc: "Great explorer of the truth the ter...",
//        link: "/services/roomsNAppartment",
//       delay: 0.2,
//     },
//     {
//       id: 2,
//       icon: <FaLemon className="text-7xl mx-auto" />,
//       title: "Food & Restaurant",
//       desc: "Great explorer of the truth the ter...",
//        link: "/services/food",
//       delay: 0.4,
//     },
//     {
//       id: 3,
//       icon: <FaHiking className="text-7xl mx-auto" />,
//       title: "Spa & Fitness",
//       desc: "Great explorer of the truth the ter...",
//        link: "/services/spaNfitness",
//       delay: 0.6,
//     },
//     {
//       id: 4,
//       icon: <FaHeadset className="text-7xl mx-auto" />,
//       title: "Sports & Gaming",
//       desc: "Great explorer of the truth the ter...",
//       link: "/services/sportsNGaming",
//       delay: 0.8,
//     },
//     {
//       id: 5,
//       icon: <FaCalendarAlt className="text-7xl mx-auto" />,
//       title: "Event & Party",
//       desc: "Great explorer of the truth the ter...",
//       link: "/services/eventsNParty",
//       delay: 1.0,
//     },
//     {
//       id: 6,
//       icon: <FaDumbbell className="text-7xl mx-auto" />,
//       title: "GYM & Yoga",
//       desc: "Great explorer of the truth the ter...",
//        link: "/services/gymNYoga",
//       delay: 1.2,
//     },
//   ];

//   return (
//     <section className="service-section py-32 bg-white text-gray-700">
//       <div className="container mx-auto px-4">
        
//         {/* Section Title */}
//         <div className="text-center mb-16">
//           <span className="text-orange-500 text-2xl mb-7 tracking-wide font-bold">
//             Our Services
//           </span>
//           <h1 className="text-4xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3">
//             We Provide Most Exclusive <br /> Hotel & Room Services
//           </h1>
//         </div>

//         {/* Service Boxes */}
//         {servicesCards && (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {services.map((service) => {
//             const isActive = activeId === service.id;

//             return (
//               // <motion.div
//               //   key={service.id}
//               //   onClick={() =>
//               //     setActiveId(isActive ? null : service.id)
//               //   }
//               //   className={`relative rounded-2xl p-8 text-center cursor-pointer border transition-all duration-300 shadow-md group
//               //     ${
//               //       isActive
//               //         ? "bg-orange-50 border-orange-500"
//               //         : "bg-white border-gray-200 hover:shadow-lg"
//               //     }`}
//               //   initial={{ opacity: 0, y: 50 }}
//               //   whileInView={{ opacity: 1, y: 0 }}
//               //   transition={{ duration: 0.8, delay: service.delay }}
//               //   viewport={{ once: true }}
//               // >
//               <motion.div
//                key={service.id}
//               onClick={() => setActiveId(isActive ? null : service.id)}
//               className={`relative py-16 px-3 text-center cursor-pointer border transition-all duration-300   group
//                 ${
//                   isActive
//                     ? "bg-orange-50 border-orange-500"
//                     : "bg-white border-gray-200 hover:bg-[#FEA116] hover:text-white hover:border-[#FEA116] hover:shadow-xl"
//                 }`}
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: service.delay }}
//               viewport={{ once: true }}
//             >

//                 {/* Counter */}
//                 {/* <span
//                   className={`absolute -top-5 left-1/2 transform -translate-x-1/2 font-bold text-lg w-10 h-10 flex items-center justify-center rounded-full shadow-md
//                   ${
//                     isActive
//                       ? "bg-orange-500 text-white"
//                       : "bg-white text-orange-500 border border-orange-500"
//                   }`}
//                 >
//                   {service.id}
//                 </span> */}
//                 <span
//             className={`
//          absolute -top-5 left-[80%] transform -translate-x-1/2 font-bold text-lg w-10 h-10 
//         flex items-center justify-center rounded-full shadow-md
//         ${isActive ? "bg-orange-500 text-white" : "bg-white text-orange-500 border border-orange-500"}
//         `}
//         >
//        {service.id}
//       </span>


//                 {/* Icon with rotation */}
//                 {/* <div
//                   className={`mt-6 transition-all duration-500 
//                     ${isActive ? "text-orange-500 scale-110" : "text-orange-500"}
//                     group-hover:rotate-[360deg]
//                   `}
//                 >
//                   {service.icon}
//                 </div> */}
//                  <div
//               className={`
//               mt-6 transition-all  duration-500 
//                ${isActive ? "text-orange-500 scale-110" : "text-orange-500"}
//               group-hover:rotate-[360deg]
//                group-hover:text-white

//              `}
//             >
//            {service.icon}
//           </div>


//                 {/* Title */}
//                 <h4
//                   className={`text-3xl font-extrabold mt-4 mb-2
//                   ${isActive ? "text-orange-500" : "text-gray-800 "}
//                       group-hover:text-white`}
//                 >
//                   {service.title}
//                 </h4>

//                 {/* Description */}
//                 <p
//                   className={`mb-4 text-[17px]
//                   ${isActive ? "text-orange-600" : "text-gray-500"}  
//                     group-hover:text-white
//                   `}
//                 >
//                   {service.desc}
//                 </p>

//                 {/* Link */}
//                 {/* {service.link && (
//                   <a
//                     href={service.link}
//                     className={`inline-flex items-center gap-2 font-medium transition
//                     ${
//                       isActive
//                         ? "text-[#343a40]"
//                         : "text-[#343a40] hover:text-orange-600"
//                     }
//                         group-hover:text-white`}
//                   >
//                     read more <FaLongArrowAltRight />
//                   </a>
//                 )} */}
//                   {/* card link */}
//             <Link
//            to={service.link} // dynamic link 
//           className={`inline-flex items-center gap-2 font-medium transition
//           ${isActive ? "text-[#343a40]" : "text-[#343a40] hover:text-orange-600"}
//            group-hover:text-white`}
//            >
//             read more <FaLongArrowAltRight />
//             </Link>

//               </motion.div>
//             );
//           })}
//         </div>
//         )}
//       </div>
//     </section>
//   );
// };

// export default OurServices;

// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   FaBuilding,
//   FaLemon,
//   FaHiking,
//   FaHeadset,
//   FaCalendarAlt,
//   FaDumbbell,
//   FaLongArrowAltRight,
// } from "react-icons/fa";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination } from "swiper/modules";

// // Import Swiper styles
// import "swiper/css";
// import "swiper/css/pagination";

// const iconMap = {
//   "Rooms & Appartment": <FaBuilding className="text-7xl mx-auto" />,
//   "Food & Restaurant": <FaLemon className="text-7xl mx-auto" />,
//   "Spa & Fitness": <FaHiking className="text-7xl mx-auto" />,
//   "Sports & Gaming": <FaHeadset className="text-7xl mx-auto" />,
//   "Event & Party": <FaCalendarAlt className="text-7xl mx-auto" />,
//   "GYM & Yoga": <FaDumbbell className="text-7xl mx-auto" />,
// };

// const routeMap = {
//   "Rooms & Appartment": "/services/roomsNAppartment",
//   "Food & Restaurant": "/services/food",
//   "Spa & Fitness": "/services/spaNfitness",
//   "Sports & Gaming": "/services/sportsNGaming",
//   "Event & Party": "/services/eventNParty",
//   "GYM & Yoga": "/services/gymNYoga",
// };

// const OurServices = () => {
//   const [activeId, setActiveId] = useState(null);
//   const [servicesCards, setServicesCards] = useState([]);
// const IMAGE_BASE_URL = "https://hms.itscripto.com/uploads/services/";

//   useEffect(() => {
//     console.log("Fetching services...");
//     fetch("https://hms.itscripto.com/api/services")
//       .then((res) => res.json())
//       .then((result) => {
//         console.log("✅ API Result:", result);
//         setServicesCards(result.data || []);
//       })
//       .catch((err) => console.log("API ERROR:", err));
//   }, []);

//   return (
//     <section className="py-32 bg-white text-gray-700">
//       <div className="container mx-auto px-4">
//         {/* Title */}
//         <div className="text-center mb-16">
//           <span className="text-orange-500 text-2xl font-bold">
//             Our Services
//           </span>
//           <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3">
//             We Provide Most Exclusive <br /> Hotel & Room Services
//           </h1>
//         </div>

//         {/* Swiper Slider */}
        
//         {servicesCards.length > 0 && (
//           <Swiper
//             modules={[Pagination]}
//             spaceBetween={30}
//             slidesPerView={3}
//             pagination={{ clickable: true }}
//             breakpoints={{
//               320: { slidesPerView: 1, spaceBetween: 20 },
//               640: { slidesPerView: 2, spaceBetween: 20 },
//               1024: { slidesPerView: 3, spaceBetween: 30 },
//             }}
//           >
//             {servicesCards.map((service, index) => {
//               const isActive = activeId === service.id;

//               return (
//                 <SwiperSlide key={service.id}>
//                   <motion.div
//                     onClick={() => setActiveId(isActive ? null : service.id)}
//                     className={`relative py-16 px-6 text-center cursor-pointer border transition-all duration-300 group
//                       ${
//                         isActive
//                           ? "bg-orange-50 border-orange-500"
//                           : "bg-white border-gray-200 hover:bg-[#f8bb60] hover:text-white hover:border-[#FEA116] hover:shadow-xl"
//                       }`}
//                     initial={{ opacity: 0, y: 50 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.6, delay: index * 0.1 }}
//                     viewport={{ once: true }}
//                   >
                  

//                   {/* <img
//   src={`${IMAGE_BASE_URL}${service.image}`}
//   alt={service.heading}
//   className="w-full h-56 object-cover rounded-xl mb-6"
// /> */}

//                     {/* Icon */}
//                     <div className="mt-6 text-orange-500 group-hover:text-white group-hover:rotate-[360deg] transition-all duration-500">
//                       {iconMap[service.heading]}
//                     </div>

//                     {/* Title */}
//                     <h4 className="text-3xl font-extrabold mt-4 mb-2  group-hover:text-white  text-orange-500">
//                       {service.heading}
//                     </h4>

//                     {/* Description */}
//                     <p className="mb-4 text-[17px] text-orange-500  group-hover:text-white line-clamp-3">
//                       {service.description}
//                     </p>

//                     {/* Link */}
//                     <Link
//                       to={routeMap[service.heading]}
//                       className="inline-flex items-center gap-2 font-medium  group-hover:text-white text-orange-500"
//                     >
//                       read more <FaLongArrowAltRight />
//                     </Link>
//                   </motion.div>
//                 </SwiperSlide>
//               );
//             })}
//           </Swiper>
//         )}
//       </div>
      
//     </section>
    
//   );
// };

// export default OurServices;
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaBuilding,
  FaLemon,
  FaHiking,
  FaHeadset,
  FaCalendarAlt,
  FaDumbbell,
} from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const iconMap = {
  "Rooms & Appartment": <FaBuilding className="text-7xl mx-auto" />,
  "Food & Restaurant": <FaLemon className="text-7xl mx-auto" />,
  "Spa & Fitness": <FaHiking className="text-7xl mx-auto" />,
  "Sports & Gaming": <FaHeadset className="text-7xl mx-auto" />,
  "Event & Party": <FaCalendarAlt className="text-7xl mx-auto" />,
  "GYM & Yoga": <FaDumbbell className="text-7xl mx-auto" />,
};

const routeMap = {
  "Rooms & Appartment": "/services/roomsNAppartment",
  "Food & Restaurant": "/services/food",
  "Spa & Fitness": "/services/spaNfitness",
  "Sports & Gaming": "/services/sportsNGaming",
  "Event & Party": "/services/eventNParty",
  "GYM & Yoga": "/services/gymNYoga",
};

const OurServices = () => {
  const [servicesCards, setServicesCards] = useState([]);

  useEffect(() => {
    fetch("https://hms.itscripto.com/api/services")
      .then((res) => res.json())
      .then((result) => {
        setServicesCards(result.data || []);
      })
      .catch((err) => console.log("API ERROR:", err));
  }, []);

  return (
    <section className="py-32 bg-white text-gray-700">
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-orange-500 text-2xl font-bold">Our Services</span>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3">
            We Provide Most Exclusive <br /> Hotel & Room Services
          </h1>
        </div>

        {/* Swiper Slider */}
        {servicesCards.length > 0 && (
          <Swiper
            modules={[Pagination]}
            spaceBetween={30}
            slidesPerView={3}
            pagination={{ clickable: true }}
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 20 },
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
            }}
          >
            {servicesCards.map((service, index) => (
              <SwiperSlide key={service.id}>
                <Link to={routeMap[service.heading]}>
                  <motion.div
                    className="relative py-16 px-6 text-center cursor-pointer border transition-all duration-300 bg-white border-gray-200 hover:bg-[#f8bb60] hover:text-white hover:border-[#FEA116] hover:shadow-xl group"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {/* Icon */}
                    <div className="mt-6 text-orange-500 group-hover:text-white group-hover:rotate-[360deg] transition-all duration-500">
                      {iconMap[service.heading]}
                    </div>

                    {/* Title */}
                    <h4 className="text-3xl font-extrabold mt-4 mb-2 group-hover:text-white text-orange-500">
                      {service.heading}
                    </h4>

                    {/* Description */}
                    <p className="mb-4 text-[17px] text-orange-500 group-hover:text-white line-clamp-3">
                      {service.description}
                    </p>
                  </motion.div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
};

export default OurServices;
