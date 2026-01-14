// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import Slider from "react-slick";
// import {
//   FaAngleDoubleLeft,
//   FaAngleDoubleRight,
//   FaLongArrowAltRight,
// } from "react-icons/fa";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import slide1 from "../../img/hero_slider/1623595517.jpg";
// import slide2 from "../../img/hero_slider/1623595549.jpg";
// import slide3 from "../../img/hero_slider/1623595697.jpg";

// function HeroSlider() {
//   const heroSlides = [
//     {
//       id: 1,
//       bg: slide1,
//       smallText: "Welcome to Hotelia",
//       title: "Luxury Living",
//       btnLink: "http://example.com/",
//     },
//     {
//       id: 2,
//       bg: slide2,
//       smallText: "Welcome to Hotelia",
//       title: "Luxury Living",
//       btnLink: "http://example.com/",
//     },
//     {
//       id: 3,
//       bg: slide3,
//       smallText: "Welcome to Hotelia",
//       title: "Luxury Living",
//       btnLink: "http://example.com/",
//     },
//   ];

//   // Custom Arrows (Visible only on Tablet & Desktop)
//   const PrevArrow = ({ onClick }) => (
//     <span
//       className="prev absolute left-5 top-1/2 -translate-y-1/2 z-10 cursor-pointer 
//       w-12 h-12 hidden md:flex items-center justify-center 
//       rounded-full border border-white text-white 
//       bg-black/40 hover:bg-black/70 transition"
//       onClick={onClick}
//     >
//       <FaAngleDoubleLeft className="text-2xl" />
//     </span>
//   );

//   const NextArrow = ({ onClick }) => (
//     <span
//       className="next absolute right-5 top-1/2 -translate-y-1/2 z-10 cursor-pointer 
//       w-12 h-12 hidden md:flex items-center justify-center 
//       rounded-full border border-white text-white 
//       bg-black/40 hover:bg-black/70 transition"
//       onClick={onClick}
//     >
//       <FaAngleDoubleRight className="text-2xl" />
//     </span>
//   );

//   // Slider Settings
//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 800,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 4000,
//     fade: true,
//     pauseOnHover: false,
//     arrows: true,
//     prevArrow: <PrevArrow />,
//     nextArrow: <NextArrow />,

//     // RESPONSIVE ARROWS (Hide arrows on 425px, 375px, 320px)
//     responsive: [
//       {
//         breakpoint: 426, // 425px and below → hide arrows
//         settings: { arrows: false },
//       },
//       {
//         breakpoint: 376, // 375px and below → hide arrows
//         settings: { arrows: false },
//       },
//       {
//         breakpoint: 321, // 320px and below → hide arrows
//         settings: { arrows: false },
//       },
//     ],
//   };

//   return (
//     <section className="hero-section relative w-full overflow-hidden" id="heroSlideActive">
//       <Slider {...settings}>
//         {heroSlides.map((slide) => (
//           <div key={slide.id}>
//             <div
//               className="single-hero-slide flex items-center justify-center 
//               relative text-center h-[90vh] bg-cover bg-center"
//               style={{ backgroundImage: `url(${slide.bg})` }}
//             >
//               <div className="absolute inset-0 bg-black opacity-80 z-0"></div>

//               <div className="container mx-auto relative  z-10 px-4">
//                 <div className="slider-text text-white">
//                   <span className="small-text md:-ml-10 lg:-ml-10  block text-2xl md:text-4xl mb-2 animate__animated animate__fadeInDown">
//                     {slide.smallText}
//                   </span>

//                   <h1 className="text-4xl md:text-7xl lg:-ml-12 md:-ml-12  font-bold mb-6 animate__animated animate__fadeInLeft">
//                     {slide.title}
//                   </h1>

//                   <a
//                     href={slide.btnLink}
//                     className="btn filled-btn inline-flex items-center mt-8 
//                     bg-[#fea116] text-white px-10 py-4 rounded-full transition 
//                     animate__animated animate__fadeInUp"
//                   >
//                     Get Started <FaLongArrowAltRight className="ml-2" />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </Slider>
//     </section>
//   );
// }

// export default HeroSlider;












import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { FaAngleDoubleLeft, FaAngleDoubleRight, FaLongArrowAltRight } from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function HeroSlider() {
  const [sliderData, setSliderData] = useState([]);

  const BASE_URL = "https://hms.itscripto.com/";

  useEffect(() => {
    fetch("https://hms.itscripto.com/api/sliders")
      .then((res) => res.json())
      .then((result) => {
        setSliderData(result.data); // your API has "data" array
        console.log("API DATA:", result.data);
      })
      .catch((err) => console.log("API ERROR:", err));
  }, []);

  const PrevArrow = ({ onClick }) => (
    <span
      className="prev absolute left-5 top-1/2 -translate-y-1/2 z-10 cursor-pointer 
      w-12 h-12 hidden md:flex items-center justify-center 
      rounded-full border border-white text-white 
      bg-black/40 hover:bg-black/70 transition"
      onClick={onClick}
    >
      <FaAngleDoubleLeft className="text-2xl" />
    </span>
  );

  const NextArrow = ({ onClick }) => (
    <span
      className="next absolute right-5 top-1/2 -translate-y-1/2 z-10 cursor-pointer 
      w-12 h-12 hidden md:flex items-center justify-center 
      rounded-full border border-white text-white 
      bg-black/40 hover:bg-black/70 transition"
      onClick={onClick}
    >
      <FaAngleDoubleRight className="text-2xl" />
    </span>
  );

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 426,
        settings: { arrows: false },
      },
    ],
  };

  return (
    <section className="hero-section relative w-full overflow-hidden">
      {sliderData.length > 0 && (
        <Slider {...settings}>
          {sliderData.map((slide) => (
            <div key={slide.id}>
              <div
                className="single-hero-slide flex items-center justify-center 
                relative text-center h-[90vh] bg-cover bg-center"
                style={{ backgroundImage: `url(${BASE_URL + slide.image})` }}
              >
                <div className="absolute inset-0 bg-black opacity-80 z-0"></div>

                <div className="container mx-auto relative z-10 px-4">
                  <div className="slider-text text-white">
                    <span className="block text-2xl md:text-4xl mb-2 animate__animated animate__fadeInDown">
                      {slide.welcomeText}
                    </span>

                    <h1 className="text-4xl md:text-7xl font-bold mb-6 animate__animated animate__fadeInLeft">
                      {slide.mainHeading}
                    </h1>

                    <a
                      href="#"
                      className="btn filled-btn inline-flex items-center mt-8 
                      bg-[#fea116] text-white px-10 py-4 rounded-full transition 
                      animate__animated animate__fadeInUp"
                    >
                      {slide.btnText} <FaLongArrowAltRight className="ml-2" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      )}
    </section>
  );
}

export default HeroSlider;
