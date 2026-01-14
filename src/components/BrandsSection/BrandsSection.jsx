// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";

// import "swiper/css";

// const brands = [
//   "https://php82.kreativdev.com/hotelia/demo/assets/img/brands/1624260969.png",
//   "https://php82.kreativdev.com/hotelia/demo/assets/img/brands/1624260980.png",
//   "https://php82.kreativdev.com/hotelia/demo/assets/img/brands/1624260990.png",
//   "https://php82.kreativdev.com/hotelia/demo/assets/img/brands/1624261000.png",
//   "https://php82.kreativdev.com/hotelia/demo/assets/img/brands/1624261012.png",
//   "https://php82.kreativdev.com/hotelia/demo/assets/img/brands/1624261023.png",
//   "https://php82.kreativdev.com/hotelia/demo/assets/img/brands/1624261034.png",
// ];

// export default function BrandsSection() {
//   return (
//     <section className="brands-section bg-[#FEA116] pt-9 scroll-pb-28 ">
//       <div className="container mx-auto">
//         <Swiper
//           modules={[Autoplay]}
//           spaceBetween={10}
//           slidesPerView={5} // show 5 brands at a time
//           loop={true}
//           autoplay={{ delay: 2000, disableOnInteraction: false }}
//           breakpoints={{
//             0: { slidesPerView: 2 },
//             640: { slidesPerView: 3 },
//             1024: { slidesPerView: 5 },
//           }}
//         >
//           {brands.map((brand, index) => (
//             <SwiperSlide key={index}>
//               <a
//                 href="#"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center justify-center "
//               >
//                 <img
//                   src={brand}
//                   alt={`brand ${index + 1}`}
//                   className="object-contain   md:max-h-40 lg:max-h-24 lg:w-20"
//                 />
//               </a>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </section>
//   );
// }


import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import React, { useState, useEffect } from "react";

import "swiper/css";

export default function BrandsSection() {
  const [data2, setData2] = useState([]);

  useEffect(() => {
    fetch("https://hms.itscripto.com/public/api/brands")
      .then((res) => res.json())
      .then((result) => {
        setData2(result);
        console.log("API DATA:", result);
      })
      .catch((err) => console.log("API ERROR:", err));
  }, []);

  // Base URL for API images
  const BASE_URL = "https://hms.itscripto.com/";

  return (
    <section className="brands-section bg-[#FEA116] pt-9 scroll-pb-28 ">
      {data2.length > 0 && (
        <div className="container mx-auto">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={10}
            slidesPerView={5}
            loop={true}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            breakpoints={{
              0: { slidesPerView: 2 },
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 5 },
            }}
          >
            {data2.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="flex items-center justify-center">
                  <img
                    src={BASE_URL + item.image}
                    alt={`brand ${index + 1}`}
                    className="object-contain md:max-h-40 lg:max-h-24 lg:w-20"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </section>
  );
}
