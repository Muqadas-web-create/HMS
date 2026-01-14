// import React from "react";
// import { FaPlay, FaLongArrowAltRight } from "react-icons/fa";
// import { motion } from "framer-motion";
// import bookingImg from "../../img/booking-img.jpg"; 

// const CtaSection = () => {
//   return (
//     <motion.section
//       initial={{ opacity: 0, y: 30 }}          
//       whileInView={{ opacity: 1, y: 0 }}       
//       transition={{ duration: 0.8 }}            
//       viewport={{ once: true }}                
//       className="relative bg-[#0f172b] mb-10 bg-center bg-cover py-36"
//       style={{
//         backgroundImage: `url(${bookingImg})`, 
//       }}
//     >
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-[#0f172b] opacity-80"></div>

//       <div className="relative container mx-auto px-4  flex-col flex justify-between md:flex-row items-center">
//         {/* Left content */}
//         <div className=" text-white ">
//           <span className="text-white text-4xl ml-8  text-center  tracking-wide font-bold">
//            <span className="-ml-7"> Looking For</span>  Luxury Hotel
//           </span>
//           <h1 className=" lg:text-8xl md:text-[30px] text-center   ml-5 font-bold mt-10">
//             Book Right  Now
//           </h1>
//           <a
//             href="#"
//             className="inline-flex items-center gap-2 bg-orange-500 ml-32 mt-7 hover:bg-orange-600 text-white font-semibold py-5 px-8 rounded-full transition"
//           >
//             Book Now <FaLongArrowAltRight />
//           </a>
//         </div>

//         {/* Video icon (right side) */}
//         <div className="md:w-2/12 mt-8 md:mt-0 md:text-right lg:-ml-16">
//           <a
//             href="#"
//             className="flex items-center justify-center w-20 h-20 bg-white text-orange-500 rounded-full mx-auto md:ml-auto shadow-lg hover:scale-105 transition-transform"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <FaPlay className="text-2xl ml-1" />
//           </a>
//         </div>
//       </div>
//     </motion.section>
//   );
// };

// export default CtaSection;
import React, { useState, useEffect } from "react";
import { FaPlay, FaLongArrowAltRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CtaSection = () => {
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    fetch("https://hms.itscripto.com/api/booking")
      .then((res) => res.json())
      .then((result) => {
        setBooking(result); // <-- correct setter
        console.log("booking Api:", result);
      })
      .catch((err) => console.log("API ERROR:", err));
  }, []);

  if (!booking) return null; // show nothing until API loads

  // If API returns relative path, prepend base URL
  const IMAGE_BASE_URL = "https://hms.itscripto.com/";

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative bg-[#0f172b] mb-10 bg-center bg-cover py-36"
      style={{
        backgroundImage: `url(${IMAGE_BASE_URL}${booking.image})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#0f172b] opacity-80"></div>

      <div className="relative container mx-auto px-4 flex-col flex justify-between md:flex-row items-center">
        {/* Left content */}
        <div className="text-white text-center md:text-left">
          <span className="text-white text-3xl tracking-wide font-bold">
            {booking.heading}
          </span>
          <h1 className="lg:text-7xl md:text-[30px] font-bold mt-10">
            {booking.mainHeading}
          </h1>
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-orange-500 mt-7 hover:bg-orange-600 text-white font-semibold py-5 px-8 rounded-full transition"
          >
            {booking.btnText} <FaLongArrowAltRight />
          </a>
        </div>

        {/* Video icon (right side) */}
        <div className="md:w-2/12 mt-8 md:mt-0 md:text-right">
          <a
            href={`${IMAGE_BASE_URL}${booking.video}`}
            className="flex items-center justify-center w-20 h-20 bg-white text-orange-500 rounded-full mx-auto md:ml-auto shadow-lg hover:scale-105 transition-transform"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaPlay className="text-2xl ml-1" />
          </a>
        </div>
      </div>
    </motion.section>
  );
};

export default CtaSection;
