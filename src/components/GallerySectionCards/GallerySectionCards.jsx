// import React, { useState } from "react";
// import { FaArrowRight } from "react-icons/fa";

// // IMPORT ALL IMAGES HERE
// import g1 from "../../img/gallery/1754475372.png";
// import g2 from "../../img/gallery/1754475381.png";
// import g3 from "../../img/gallery/1754475391.png";
// import g4 from "../../img/gallery/1754475400.png";
// import g5 from "../../img/gallery/1754475409.png";
// import g6 from "../../img/gallery/1754475427.png";
// import g7 from "../../img/gallery/1754475438.png";
// import g8 from "../../img/gallery/1754475446.png";
// import g9 from "../../img/gallery/1754475455.png";

// // ALL GALLERY ITEMS IN SAME FILE
// const galleryItems = [
//   { img: g1, category: "guest-rooms", title: "Displaying the different types of guest rooms available" },
//   { img: g2, category: "guest-rooms", title: "Displaying the different types of guest rooms available" },
//   { img: g3, category: "guest-rooms", title: "Displaying the different types of guest rooms available" },

//   { img: g4, category: "event-spaces", title: "Highlighting the hotel's event & conference spaces" },
//   { img: g5, category: "event-spaces", title: "Highlighting the hotel's event & conference spaces" },
//   { img: g6, category: "event-spaces", title: "Highlighting the hotel's event & conference spaces" },

//   { img: g7, category: "spa-and-wellness", title: "Displaying images of the hotel's spa facilities" },
//   { img: g8, category: "spa-and-wellness", title: "Displaying images of the hotel's spa facilities" },
//   { img: g9, category: "spa-and-wellness", title: "Displaying images of the hotel's spa facilities" },
// ];

// const GallerySectionCards = () => {
//   const [filter, setFilter] = useState("*");
//   const filtered =
//     filter === "*"
//       ? galleryItems
//       : galleryItems.filter((item) => item.category === filter);
 
      
//       
//   return (
//     <section className="gallery-wrap py-[130px]">
//    
//       <div className="container mx-auto px-4">

//         {/* FILTER BUTTONS */}
//         <div className="gallery-filter text-center mb-10">
//         <ul className="flex justify-center gap-6 text-lg font-semibold">
//       <li
//     className="cursor-pointer flex items-center gap-2 group"
//     onClick={() => setFilter("*")}
//     >
//       <FaArrowRight
//       className={`text-[#FEA116] transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 ${
//         filter === "*" ? "opacity-100 translate-x-0" : ""
//       }`}
//       />
//       <span
//       className={`transition-colors duration-300 ${
//         filter === "*" ? "text-[#FEA116] font-extrabold text-xl" : "text-black"
//       }`}
//     >
//       Show All
//     </span>
//   </li>

//      <li
//     className="cursor-pointer flex items-center gap-2 group"
//     onClick={() => setFilter("guest-rooms")}
//     >
//     <FaArrowRight
//       className={`text-[#FEA116] transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 ${
//         filter === "guest-rooms" ? "opacity-100 translate-x-0" : ""
//       }`}
//     />
//         <span
//         className={`transition-colors duration-300 ${
//         filter === "guest-rooms"
//           ? "text-[#FEA116]"
//           : "text-black font-extrabold text-xl group-hover:text-[#FEA116]"
//       }`}
//     >
//       Guest Rooms
//     </span>
//   </li>

//      <li
//       className="cursor-pointer flex items-center gap-2 group"
//       onClick={() => setFilter("event-spaces")}
//     >
//       <FaArrowRight
//       className={`text-[#FEA116] transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 ${
//         filter === "event-spaces" ? "opacity-100 translate-x-0" : ""
//       }`}
//     />
//        <span
//         className={`transition-colors duration-300 ${
//         filter === "event-spaces"
//           ? "text-[#FEA116]"
//           : "text-black font-extrabold text-xl group-hover:text-[#FEA116]"
//       }`}
//     >
//       Event Spaces
//       </span>
//      </li>

//     <li
//     className="cursor-pointer flex items-center gap-2 group"
//     onClick={() => setFilter("spa-and-wellness")}
//      >
//       <FaArrowRight
//       className={`text-[#FEA116] transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 ${
//         filter === "spa-and-wellness" ? "opacity-100 translate-x-0" : ""
//       }`}
//     />
//        <span
//         className={`transition-colors duration-300 ${
//         filter === "spa-and-wellness"
//           ? "text-[#FEA116]"
//           : "text-black font-extrabold text-xl group-hover:text-[#FEA116]"
//       }`}
//     >
//         Spa and Wellness
//         </span>
//         </li>
//        </ul>
//         </div>

//         {/* GALLERY GRID */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mx-6 -space-x-1 gallery-items">

//           {filtered.map((item, index) => (
//             <div key={index}>
//               <a
//                 href={item.img}
//                 className="gallery-item bg-light block  overflow-hidden relative group"
//               >
//                 <img
//                   src={item.img}
//                   className="w-full h-[360px] object-cover group-hover:scale-110 transition-all duration-300"
//                 />

//                <div className="
//               absolute inset-0 
//               bg-black/60 
//               opacity-0 group-hover:opacity-100 
//               transition-all duration-300 
//               flex items-start p-6
//              ">
//              <h3 className="text-white text-3xl font-extrabold">
//               {item.title}
//               </h3>
//              </div>
//               </a>
//             </div>
//           ))}

//         </div>
//       </div>
//     </section>
//   );
// };

// export default GallerySectionCards;

import React, { useEffect, useState, useMemo } from "react";
import { FaArrowRight } from "react-icons/fa";

const API_URL = "https://hms.itscripto.com/api/gallery";
const IMAGE_BASE_URL = "https://hms.itscripto.com/gallery/photos/";

const GallerySectionCards = () => {
  const [galleryData, setGalleryData] = useState([]);
  const [filter, setFilter] = useState("*");
  const [loading, setLoading] = useState(true);

  // FETCH GALLERY DATA
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((result) => {
        setGalleryData(result.data || []);
        console.log("Gallery data",result)
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gallery API Error:", err);
        setLoading(false);
      });
  }, []);

  // PREPARE & FILTER GALLERY ITEMS
  const filteredItems = useMemo(() => {
    return galleryData.flatMap((category) => {
      if (filter !== "*" && category.name !== filter) return [];

      return category.photos.map((photo) => ({
        id: photo.id,
        img: `${IMAGE_BASE_URL}${photo.image}`,
        title: photo.description,
      }));
    });
  }, [galleryData, filter]);

  if (loading) {
    return (
      <section className="py-32 text-center text-xl font-semibold">
        Loading gallery...
      </section>
    );
  }

  return (
    <section className="gallery-wrap py-[130px]">
      <div className="container mx-auto px-4">

        {/* FILTER BUTTONS */}
        <div className="gallery-filter text-center mb-10">
          <ul className="flex justify-center gap-8 text-lg font-semibold">

            {[
              { label: "Show All", value: "*" },
              { label: "Guest Rooms", value: "Guest Rooms" },
              { label: "Event Spaces", value: "Event Spaces" },
              { label: "Spa and Wellness", value: "Spa and Wellness" },
            ].map((item) => (
              <li
                key={item.value}
                onClick={() => setFilter(item.value)}
                className="cursor-pointer flex items-center gap-2 group"
              >
                <FaArrowRight
                  className={`text-[#FEA116] transform -translate-x-4 opacity-0
                    group-hover:translate-x-0 group-hover:opacity-100
                    transition-all duration-300
                    ${filter === item.value ? "opacity-100 translate-x-0" : ""}`}
                />
                <span
                  className={`transition-all duration-300
                    ${filter === item.value
                      ? "text-[#FEA116] font-extrabold text-xl"
                      : "text-black group-hover:text-[#FEA116]"}
                  `}
                >
                  {item.label}
                </span>
              </li>
            ))}

          </ul>
        </div>

        {/* GALLERY GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mx-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="overflow-hidden">
              <div className="relative group">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-[360px] object-cover
                  group-hover:scale-110 transition-all duration-300"
                />

                <div className="absolute inset-0 bg-black/60 opacity-0
                  group-hover:opacity-100 transition-all duration-300
                  flex items-start p-6"
                >
                  <h3 className="text-white text-3xl font-extrabold">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GallerySectionCards;
