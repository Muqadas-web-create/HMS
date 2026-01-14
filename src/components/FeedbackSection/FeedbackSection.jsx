// import React, { useState } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";

// function FeedbackSection() {
//   const [activeIndex, setActiveIndex] = useState(null);

//   // Add more feedback items for better autoplay and looping
//   const feedbacks = [
//     { text: "Omnis voluptas assumde est omnis dolor reporibus autem quidam et aut ciise debitiset arerum neces tibus saep on ways feels like ways.", author: "James M. Varney" },
//     { text: "At vero eos et accusamu way set iusto odio dignis ducimus qui bpraes enum voluptatum deleniti atque corrupti quos dolores others worlds.", author: "David K. Vinson" },
//     { text: "Omnis voluptas assumde est omnis dolor reporibus autem quidam et aut ciise debitiset arerum neces tibus saep on ways feels like ways.", author: "James M. Varney" },
//     { text: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", author: "Sarah L. Connor" },
//     { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", author: "Michael Scott" },
//     { text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem.", author: "Pam Beesly" },
//   ];

//   return (
//     <section className="relative  bg-[#0F172B] py-24 overflow-hidden">

//       {/* Inline CSS for pagination bullets */}
//         <style>{`
//   .swiper-pagination {
//   bottom: -6px !important;   /* dots ko aur neeche laane ke liye */

//   }
// .swiper {
//   padding-bottom: 60px !important;
// }
//   .swiper-pagination-bullet {
//     background: #FEA116 !important;
//     opacity: 0.5 !important;
//   }

//   .swiper-pagination-bullet-active {
//     background: #FEA116 !important;
//     opacity: 1 !important;
//     width: 12px !important;
//     height: 12px !important;
//     margin: 0 6px !important;
//   }
// `}</style>

           


//       {/* Background shape */}
//       <div
//         className="absolute inset-0 bg-cover bg-center opacity-20"
//         style={{ backgroundImage: `url('/img/shape/05.png')` }}
//       ></div>

//       <div className="container mx-auto relative z-10">
//         {/* Section title */}
//         <div className="text-center mb-12">
//           <span className="text-[#FEA116] text-xl font-extrabold tracking-wider">
//             Clients Feedback
//           </span>
//           <h1 className="lg:text-5xl md:text-4xl font-bold text-white mt-3">
//             What Our Satisfied Clients <br /> Say About Us
//           </h1>
//         </div>

//         {/* Slider */}
//         <Swiper
//           modules={[Pagination, Autoplay]}
//           spaceBetween={30}
//           slidesPerView={3}
//           pagination={{ clickable: true }}
//           autoplay={{ delay: 2500, disableOnInteraction: false }}
//           loop={true}
//           breakpoints={{
//             0: { slidesPerView: 1 },
//             640: { slidesPerView: 2 },
//             1024: { slidesPerView: 3 },
//           }}
//           className="pb-32"
//         >
//           {feedbacks.map((fb, index) => (
//             <SwiperSlide key={index}>
//               <div
//                 onMouseEnter={() => setActiveIndex(index)}
//                 onMouseLeave={() => setActiveIndex(null)}
//                 className={`p-6 cursor-pointer duration-300 h-96 flex flex-col justify-between
//                   ${activeIndex === index
//                     ? "border-4 border-[#FEA116]  bg-amber-200 shadow-xl"
//                     : "border border-transparent bg-white shadow-xl"
//                   }`}
//               >
//                 <p
//                   className={`mb-4 leading-relaxed ${
//                     activeIndex === index ? "font-bold text-xl text-[#0F172B]" : "text-[#0F172B] text-2xl"
//                   }`}
//                 >
//                   {fb.text}
//                 </p>
//                 {/* <h5
//                   className={`text-lg ${
//                     activeIndex === index
//                       ? "text-[#FEA116] font-bold"
//                       : "text-[#FEA116] font-semibold"
                 
//                     }`}
                    
//                 >
//                   {fb.author}
//                 </h5>
//                */}
//        <div className="flex items-center">
//        <div className="w-10 h-[2px] bg-[#FEA116] mr-3"></div> {/* Horizontal line */}
//         <h5
//         className={`text-lg ${
//         activeIndex === index
//         ? "text-[#FEA116] font-bold"
//         : "text-[#FEA116] font-semibold"
//          }`}
//        >
//           {fb.author}
//         </h5>
//          </div>

//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>

//       </div>
//     </section>
//   );
// }

// export default FeedbackSection;
// import React, { useState } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination } from "swiper/modules";
// import { Link } from "react-router-dom";

// import "swiper/css";
// import "swiper/css/pagination";

// function FeedbackSection() {
//   const [activeIndex, setActiveIndex] = useState(null);
     
//   const feedbacks = [
//     { text: "Omnis voluptas assumde est omnis dolor reporibus autem quidam et aut ciise debitiset arerum neces tibus saep on ways feels like ways.", author: "James M. Varney" },
//     { text: "At vero eos et accusamu way set iusto odio dignis ducimus qui bpraes enum voluptatum deleniti atque corrupti quos dolores others worlds.", author: "David K. Vinson" },
//     { text: "Omnis voluptas assumde est omnis dolor reporibus autem quidam et aut ciise debitiset arerum neces tibus saep on ways feels like ways.", author: "James M. Varney" },
//     { text: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", author: "Sarah L. Connor" },
//     { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", author: "Michael Scott" },
//     { text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem.", author: "Pam Beesly" },
//   ];

//   return (
//     <section className="relative bg-[#0F172B] py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden">
//       {/* Inline CSS for pagination bullets */}
//       <style>{`
//         .swiper-pagination { bottom: -6px !important; }
//         .swiper { padding-bottom: 60px !important; }
//         .swiper-pagination-bullet {
//           background: #FEA116 !important;
//           opacity: 0.5 !important;
//         }
//         .swiper-pagination-bullet-active {
//           background: #FEA116 !important;
//           opacity: 1 !important;
//           width: 12px !important;
//           height: 12px !important;
//           margin: 0 6px !important;
//         }
//       `}</style>

//       {/* Background shape */}
//       <div
//         className="absolute inset-0 bg-cover bg-center opacity-20"
//         style={{ backgroundImage: `url('/img/shape/05.png')` }}
//       ></div>

//       <div className="container mx-auto relative z-10 px-4">
//         {/* Section title */}
//         <div className="text-center mb-10 sm:mb-12 md:mb-16">
//           <span className="text-[#FEA116] text-lg sm:text-xl font-extrabold tracking-wider">
//             Clients Feedback
//           </span>
//           <h1 className="text-white mt-2 sm:mt-3 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-snug">
//             What Our Satisfied Clients <br /> Say About Us
//           </h1>
//         </div>

//         {/* Slider */}
//         <Swiper
//           modules={[Pagination, Autoplay]}
//           spaceBetween={20} // smaller space on mobile
//           slidesPerView={1}
//           pagination={{ clickable: true }}
//           autoplay={{ delay: 2500, disableOnInteraction: false }}
//           loop={true}
//           breakpoints={{
//             640: { slidesPerView: 1, spaceBetween: 20 }, // sm
//             768: { slidesPerView: 2, spaceBetween: 25 }, // md
//             1024: { slidesPerView: 3, spaceBetween: 30 }, // lg
//           }}
//           className="pb-24 sm:pb-28 md:pb-32"
//         >
//           {feedbacks.map((fb, index) => (
//             <SwiperSlide key={index}>
//               <div
//                 onMouseEnter={() => setActiveIndex(index)}
//                 onMouseLeave={() => setActiveIndex(null)}
//                 className={`p-4 sm:p-6 md:p-8 cursor-pointer flex flex-col justify-between
//                   h-auto sm:h-80 md:h-96
//                   ${activeIndex === index
//                     ? "border-4 border-[#FEA116] bg-amber-200 shadow-xl"
//                     : "border border-transparent bg-white shadow-xl"
//                   }`}
//               >
//                 <p
//                   className={`mb-4 leading-relaxed text-sm sm:text-base md:text-lg lg:text-xl
//                     ${activeIndex === index ? "font-bold text-[#0F172B]" : "text-[#0F172B] font-medium"}
//                   `}
//                 >
//                   {fb.text}
//                 </p>

//                 <div className="flex items-center mt-auto">
//                   <div className="w-10 h-[2px] bg-[#FEA116] mr-3"></div>
//                   <h5
//                     className={`text-sm sm:text-base md:text-lg lg:text-xl
//                       ${activeIndex === index ? "text-[#FEA116] font-bold" : "text-[#FEA116] font-semibold"}
//                     `}
//                   >
//                     {fb.author}
//                   </h5>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </section>
//   );
// }

// export default FeedbackSection;
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";

function FeedbackSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [cards, setCards] = useState([]);

  useEffect(() => {
    fetch("https://hms.itscripto.com/api/testimonials")
      .then((res) => res.json())
      .then((result) => {
        setCards(result); // result already array hota hai
        console.log("API DATA:", result);
      })
      .catch((err) => console.log("API ERROR:", err));
  }, []);

  return (
    <section className="relative bg-[#0F172B] py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden">
      <style>{`
        .swiper-pagination { bottom: -6px !important; }
        .swiper { padding-bottom: 60px !important; }
        .swiper-pagination-bullet {
          background: #FEA116 !important;
          opacity: 0.5 !important;
        }
        .swiper-pagination-bullet-active {
          background: #FEA116 !important;
          opacity: 1 !important;
          width: 12px !important;
          height: 12px !important;
          margin: 0 6px !important;
        }
      `}</style>

      {/* Background shape */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url('/img/shape/05.png')` }}
      ></div>

      <div className="container mx-auto relative z-10 px-4">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <span className="text-[#FEA116] text-lg sm:text-xl font-extrabold tracking-wider">
            Clients Feedback
          </span>
          <h1 className="text-white mt-2 sm:mt-3 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-snug">
            What Our Satisfied Clients <br /> Say About Us
          </h1>
        </div>

        {cards.length > 0 && (
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            loop={true}
            breakpoints={{
              640: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 25 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
            }}
            className="pb-24 sm:pb-28 md:pb-32"
          >
            {cards.map((fb, index) => (
              <SwiperSlide key={fb.id}>
                <div
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  className={`p-4 sm:p-6 md:p-8 cursor-pointer flex flex-col justify-between
                    h-auto sm:h-80 md:h-96
                    ${
                      activeIndex === index
                        ? "border-4 border-[#FEA116] bg-amber-200 shadow-xl"
                        : "border border-transparent bg-white shadow-xl"
                    }`}
                >
                  <p
                    className={`mb-4 leading-relaxed text-sm sm:text-base md:text-lg lg:text-xl
                      ${
                        activeIndex === index
                          ? "font-bold text-[#0F172B]"
                          : "text-[#0F172B] font-medium"
                      }
                    `}
                  >
                    {fb.review}
                  </p>

                  <div className="flex items-center mt-auto">
                    <div className="w-10 h-[2px] bg-[#FEA116] mr-3"></div>
                    <h5
                      className={`text-sm sm:text-base md:text-lg lg:text-xl
                        ${
                          activeIndex === index
                            ? "text-[#FEA116] font-bold"
                            : "text-[#FEA116] font-semibold"
                        }
                      `}
                    >
                      {fb.person_name}
                    </h5>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
}

export default FeedbackSection;
