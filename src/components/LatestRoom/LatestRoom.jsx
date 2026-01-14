
// import React from "react";
// import Slider from "react-slick";
// import honeymoonSuiteImg from "../../img/rooms/1623649430.jpg";
// import presidentialSuiteImg from "../../img/rooms/1623649643.jpg";
// import oceanfrontRoomImg from "../../img/rooms/1623649980.jpg";
// import kingsCourtImg from "../../img/rooms/1623650331.jpg";
// import deluxeQueenImg from "../../img/rooms/1623650538.jpg";
// import superiorFamilyImg from "../../img/rooms/1623650701.jpg";
// import couplesDeluxeImg from "../../img/rooms/1623648535.jpg";
// import familySuiteImg from "../../img/rooms/1623649132.jpg";
// import { FaBed, FaBath, FaUser, FaChild } from "react-icons/fa";

// // Custom arrows
// // const NextArrow = ({ onClick }) => (
// //   <button
// //     className="absolute top-1/2 right-2 transform -translate-y-1/2 text-yellow-500 text-2xl z-10"
// //     onClick={onClick}
// //   >
// //     &rarr;
// //   </button>
// // );

// // const PrevArrow = ({ onClick }) => (
// //   <button
// //     className="absolute top-1/2 left-2 transform -translate-y-1/2 text-yellow-500 text-2xl z-10"
// //     onClick={onClick}
// //   >
// //     &larr;
// //   </button>
// // );

// function LatestRoomsSlider() {
//   const rooms = [
//     { id: 1, name: "Deluxe Queen", description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some", price: 100, beds: 5, baths: 3, adults: 2, children: 0, img: deluxeQueenImg },
//     { id: 2, name: "Superior Family", description:"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been alteration in some", price: 70, beds: 4, baths: 2, adults: 2, children: 2, img: superiorFamilyImg },
//     { id: 3, name: "Couple's Deluxe", description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some", price: 20, beds: 2, baths: 2, adults: 1, children: 2, img: couplesDeluxeImg },
//     { id: 4, name: "Family Suite",  description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some",price: 30, beds: 1, baths: 1, adults: 2, children: 3, img: familySuiteImg },
//     { id: 5, name: "Honeymoon Suite", description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some", price: 30, beds: 4, baths: 2, adults: 1, children: 1, img: honeymoonSuiteImg },
//     { id: 6, name: "Presidential Suite", description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some", price: 40, beds: 3, baths: 2, adults: 2, children: 2, img: presidentialSuiteImg },
//     { id: 7, name: "Oceanfront Room", description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some", price: 50, beds: 1, baths: 1, adults: 3, children: 1, img: oceanfrontRoomImg },
//     { id: 8, name: "King's Court", description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some", price: 20, beds: 4, baths: 3, adults: 1, children: 0, img: kingsCourtImg },
//   ];

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 3, 
//     slidesToScroll: 1,
//     arrows: false, 
//     responsive: [
//       { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } }, // tablet
//       { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1 } }, // mobile
//     ],
//   };

//   return (
//     <section className="bg-[#0F172B]  py-32 relative">
//       <div className="container mx-auto  px-4">
// <div className="w-full mb-12 space-y-4 text-white flex flex-col items-center justify-center text-center">
//   <span className="flex items-center gap-3 text-yellow-500 text-xl tracking-widest font-bold">
//     <span className="w-12 h-[2px] bg-yellow-500"></span>
//     Featured Rooms
//   </span>

//   <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
//     Modern Hotel & Room For Luxury Living
//   </h1>

//   <p className="max-w-xl text-center px-4 sm:px-10 md:px-0 md:max-w-2xl lg:max-w-3xl">
//     Ullam corporis suscipit laboriosam nisi ut aliqucoe modi consequatur Quis autem vel eum iure reprehenderit...
//   </p>
// </div>


//         {/* Slider */}
//         <div className="w-full relative">
//           <Slider {...settings}>
//             {rooms.map((room) => (
//               <div key={room.id} className="px-2">
//                 <div className="bg-white overflow-hidden shadow-lg relative">
//                   <img
//                     src={room.img}
//                     alt={room.name}
//                     className="w-full h-64 object-cover"
//                   />
//                   <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded">
//                     ${room.price} / Night
//                   </div>
//                   <div className="p-6 py-11">
//                     <h4 className="text-2xl font-extrabold mb-2">{room.name}</h4>
//                    <p className="text-xl text-[#666565] pt-4 font-semibold mb-2">{room.description}</p>
//                     {/* <ul className="flex flex-wrap text-gray-500 gap-4 text-sm">
//                       <li>{room.beds} Beds</li>
//                       <li>{room.baths} Baths</li>
//                       <li>{room.adults} Adults</li>
//                       {room.children > 0 && <li>{room.children} Children</li>}
//                     </ul> */}
//                <ul className="flex flex-wrap gap-4 text-gray-500 text-sm pt-3 text-center space-x-8">
//                <li className="flex flex-col items-center gap-1">
//                <div className="flex items-center gap-1">
//               <FaBed  className="text-[#FEA116]"/> 2
//                </div>
//                  <span className="relative text-center">
//                    Beds
//                  </span>
//                </li>
//                <li className="flex flex-col items-center gap-1">
//                  <div className="flex items-center gap-1">
//                    <FaBath className="text-[#FEA116]" /> 2
//                  </div>
//                  <span className="relative text-center">
//                    Baths
//                  </span>
//                </li>
//                <li className="flex flex-col items-center gap-1">
//                  <div className="flex items-center gap-1">
//                    <FaUser className="text-[#FEA116]" /> 1
//                  </div>
//                  <span className="relative text-center">
//                    Adult
//                  </span>
//                </li>
//                <li className="flex flex-col items-center gap-1">
//                  <div className="flex items-center gap-1">
//                    <FaChild className="text-[#FEA116]" /> 2
//                  </div>
//                  <span className="relative text-center">
//                    Children
//                  </span>
//                </li>
//                 </ul>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </Slider>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default LatestRoomsSlider;

import Slider from "react-slick";

import honeymoonSuiteImg from "../../img/rooms/1623649430.jpg";
import presidentialSuiteImg from "../../img/rooms/1623649643.jpg";
import oceanfrontRoomImg from "../../img/rooms/1623649980.jpg";
import kingsCourtImg from "../../img/rooms/1623650331.jpg";
import deluxeQueenImg from "../../img/rooms/1623650538.jpg";
import superiorFamilyImg from "../../img/rooms/1623650701.jpg";
import couplesDeluxeImg from "../../img/rooms/1623648535.jpg";
import familySuiteImg from "../../img/rooms/1623649132.jpg";
import React, { useState, useEffect } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";

import { FaBed, FaBath, FaUser, FaChild } from "react-icons/fa";

function LatestRoomsSlider() {
  const BASE_URL = "https://hms.itscripto.com/uploads/rooms/";
  const [myData, setMyData] = useState([]);
  //  const rooms = [
  //    { id: 1, name: "Deluxe Queen", description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some", price: 100, beds: 5, baths: 3, adults: 2, children: 0, img: deluxeQueenImg },
  //   { id: 2, name: "Superior Family", description:"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been alteration in some", price: 70, beds: 4, baths: 2, adults: 2, children: 2, img: superiorFamilyImg },
  //    { id: 3, name: "Couple's Deluxe", description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some", price: 20, beds: 2, baths: 2, adults: 1, children: 2, img: couplesDeluxeImg },
  //    { id: 4, name: "Family Suite",  description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some",price: 30, beds: 1, baths: 1, adults: 2, children: 3, img: familySuiteImg },
  //    { id: 5, name: "Honeymoon Suite", description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some", price: 30, beds: 4, baths: 2, adults: 1, children: 1, img: honeymoonSuiteImg },
  //    { id: 6, name: "Presidential Suite", description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some", price: 40, beds: 3, baths: 2, adults: 2, children: 2, img: presidentialSuiteImg },
  //    { id: 7, name: "Oceanfront Room", description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some", price: 50, beds: 1, baths: 1, adults: 3, children: 1, img: oceanfrontRoomImg },
  //    { id: 8, name: "King's Court", description:"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some", price: 20, beds: 4, baths: 3, adults: 1, children: 0, img: kingsCourtImg },
  // ];
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    arrows: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } }, // tablet
      { breakpoint: 640,  settings: { slidesToShow: 1 } }, // mobile
    ],
  };
  const repeatedRooms =
  myData.length >= 3
    ? myData
    : [...myData, ...myData, ...myData];

   useEffect(() => {
        fetch("https://hms.itscripto.com/api/rooms")
          .then((res) => res.json())
          .then((result) => {
          setMyData(result.data);   
            console.log("features of room:", result.data);

          })
          .catch((err) => console.log("API ERROR:", err));
      }, []);
  return (
    
    <section className="bg-[#0F172B] py-16 md:py-24">
      <div className="container mx-auto px-4">
       <style>
{`
  .slick-dots li button:before {
  color: #FEA116 !important;
    opacity: 1 !important;    /* Fully visible */
  font-size: 16px !important;   /* size bara */
  font-weight: 700 !important;  /* bold */
  margin-top: 8px !important;   /* thora neeche */
}

.slick-dots li.slick-active button:before {
  color: white  !important;
    opacity: 1 !important;    /* Fully visible */
  font-size: 18px !important;   /* active dot thora aur bara */
  font-weight: 900 !important;  /* zyada bold */
  margin-top: 8px !important;   /* same spacing */
}

`}
</style>

        {/* Section Header */}
        <div className="text-center text-white mb-12 space-y-4">
          <div className="flex items-center justify-center gap-3 text-yellow-500 text-xl font-bold">
            <span className="w-12 h-[2px] bg-yellow-500"></span>
            Featured Rooms
          </div>

          <h1 className="text-3xl md:text-5xl font-bold">
            Modern Hotel & Room For Luxury Living
          </h1>

          <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base">
            Ullam corporis suscipit laboriosam nisi ut aliquid modi consequatur.  
          </p>
        </div>

        {/* Slider */}
{myData.length > 0 && (
  <Slider {...settings}>
    {repeatedRooms.map((room, index) => {
      const image =
        room.images && room.images.length > 0
          ? room.images[0].image
          : "placeholder.jpg";

      return (
        <div key={index} className="px-3 ">
          <div className="bg-white overflow-hidden ">
          <div className="relative">
         <Link to={`/roomsDetailPage/${room.id}`}>
          <img
         src={`${BASE_URL}${image}`}
         alt={room.room_type}
        className="w-full h-48 md:h-64 object-cover cursor-pointer"
        />
     </Link>


              <span className="absolute  top-4 right-4 bg-yellow-500 text-white px-3   rounded text-sm">
                ${room.price} / Night
              </span>
            </div>

            <div className="py-10 px-5">
              <h4 className="text-2xl font-extrabold mb-2">
                {room.room_type}
              </h4>

              <p className="text-gray-600 text-xl mb-4 pt-3">
                {room.details?.slice(0, 120)}...
              </p>

              <ul className="flex justify-between mx-4 pt-4 text-gray-500 text-xl">
                <li className="flex items-center gap-1">
                  <FaBed className="text-[#FEA116]" /> {room.bedrooms}
                </li>
                <li className="flex items-center gap-1">
                  <FaBath className="text-[#FEA116]" /> {room.bathrooms}
                </li>
                <li className="flex items-center gap-1">
                  <FaUser className="text-[#FEA116]" /> {room.adults}
                </li>
                {room.kids > 0 && (
                  <li className="flex items-center gap-1">
                    <FaChild className="text-[#FEA116]" /> {room.kids}
                  </li>
                )}
              </ul>
            </div>

          </div>
        </div>
      );
    })}
  </Slider>
)}


      </div>
    </section>
  );
}

export default LatestRoomsSlider;