// import React, { useState } from "react";
// import { FaBed, FaBath, FaUsers, FaChild ,FaLongArrowAltRight} from "react-icons/fa";
// import { FaAngleDoubleRight } from "react-icons/fa";
// import { Range } from "react-range";
// import { Link } from "react-router-dom";

// function BreadCrumbRooms() {
//       const [values, setValues] = useState([0, 500]); // initial min/max
//        const [showMore, setShowMore] = useState(false);

//     const rooms = [
//   {
//     id: 43,
//     title: "Skyview Penthouse",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1640079042.jpg",
//     price: 200,
//     beds: 4,
//     baths: 3,
//     adults: 4,
//      children: 0,
//      link:"/rooms/roomsDetail"

//   },
//   {
//     id: 40,
//     title: "Grand Family",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623651255.jpg",
//     price: 80,
//     beds: 3,
//     baths: 2,
//     adults: 3,
//     children: 2,
//     link:"/rooms/roomsDetail"
//   },
//   {
//     id: 39,
//     title: "Classic Twin",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623650898.jpg",
//     price: 120,
//     beds: 3,
//     baths: 3,
//     adults: 1,
//     children: 0,
//   },
//   {
//     id: 38,
//     title: "Superior Family",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623650701.jpg",
//     price: 70,
//     beds: 4,
//     baths: 2,
//     adults: 2,
//     children: 2,
//    link:"/rooms/roomsDetail"
//   },
//   {
//     id: 37,
//     title: "Deluxe Queen",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623650538.jpg",
//     price: 100,
//     beds: 5,
//     baths: 3,
//     adults: 2,
//     children: 0,
//      link:"/rooms/roomsDetail"
//   },
//   {
//     id: 36,
//     title: "King’s Court",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623650331.jpg",
//     price: 20,
//     beds: 4,
//     baths: 3,
//     adults: 1,
//     children: 0,
//    link:"/rooms/roomsDetail"
//   },
// ];

//   const amenities = [
//     { id: 10, label: "Free Wifi" },
//     { id: 11, label: "Parking" },
//     { id: 12, label: "Family Rooms" },
//     { id: 13, label: "Non Smoking Rooms" },
//     { id: 14, label: "Gym / Fitness Centre" },
//     { id: 15, label: "Pets Allowed" },
//     { id: 16, label: "Tea/Coffee Maker in All Rooms" },
//   ];


//   return (
//     <div>
//       {/* Breadcrumb */}
//    <section className="relative h-72 bg-center bg-cover" 
//          style={{ backgroundImage: "url('https://php82.kreativdev.com/hotelia/demo/assets/img/1630136019.jpg')" }}>
//   {/* Overlay */}
//   <div className="absolute inset-0 bg-[#0f172b] opacity-70"></div>

//   {/* Content */}
//   <div className="relative container mx-auto text-center pt-20 text-white z-10">
//     <h1 className="text-7xl font-extrabold mb-2">Rooms</h1>
//     <ul className="flex justify-center items-center gap-2 text-lg">
//       <li>
//         <a href="#" className="hover:text-yellow-400">
//           Home
//         </a>
//       </li>
//       <li>
//         <span>
//         <FaAngleDoubleRight />
//         </span>
//       </li>
//       <li>Rooms</li>
//     </ul>
//   </div>
// </section>

//       {/* Rooms Listing */}
//       <section className="py-20 container mx-auto px-4 grid md:grid-cols-12 gap-8">
//         {/* Rooms Grid */}
//         <div className="md:col-span-8  grid md:grid-cols-2 gap-6">
//           {rooms.map((room) => (
//             <div
//               key={room.id}
//               className="bg-white rounded-lg  overflow-hidden shadow hover:shadow-lg transition-shadow"
//             >
//               <Link to="/roomsDetailPage" className="relative block h-56 md:h-64">
//                 <img
//                   src={room.img}
//                   alt={room.title}
//           className="w-full h-full  object-cover transform transition-transform duration-500 ease-in-out hover:scale-110"
//                 />
//                 <div className="absolute  top-2 right-2 bg-[#fd7e14] text-white px-3 py-1 font-semibold">
//                   ${room.price} / Night
//                 </div>
//               </Link>

//               <div className="p-4">
//                 <h3 className="text-2xl font-bold mb-2">
//                     <Link to="/roomsDetailPage" className="hover:text-yellow-500">
//                     {room.title}
//                      </Link>
//                 </h3>
//                 <p className="text-gray-600 pt-6 mb-2">
//                   Lorem Ipsum is simply dummy text of the printing and typesetting industry.
//                 </p>
//                 <ul className="flex flex-wrap gap-4 pt-8 text-gray-700 text-sm mb-2">
//                   <li className="flex items-center gap-1">
//                     <FaBed className="text-[#fd7e14]"/> {room.beds} Beds
//                   </li>
//                   <li className="flex items-center gap-1">
//                     <FaBath  className="text-[#fd7e14]"/> {room.baths} Baths
//                   </li>
//                   <li className="flex items-center gap-1">
//                     <FaUsers className="text-[#fd7e14]" /> {room.adults} Adults
//                   </li>
//                   {room.children > 0 && (
//                     <li className="flex items-center gap-1">
//                       <FaChild /> {room.children} Children
//                     </li>
//                   )}
//                 </ul>
              
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Sidebar Filters */}
//         <div className="md:col-span-4 space-y-6">
//           <div className="bg-gray-100 p-6 rounded-lg shadow">
//             <h4 className="text-lg font-bold mb-4">Filters</h4>
//             <form>
//               <div className="mb-4">
//                 <label className="block text-[#666565] font-semibold mb-1">Check In / Out Date</label>
//                 <input
//                   type="text"
//                   placeholder="Dates "
//                   className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2"
//                 />
//               </div>

//               <div className="mb-4 space-y-4">
//                 <div>
//                   <label className="block text-[#666565] font-semibold mb-1">Beds</label>
//                   <select className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
//                     <option>All</option>
//                     <option>1</option>
//                     <option>2</option>
//                     <option>3</option>
//                     <option>4</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-[#666565] font-semibold mb-1">Baths</label>
//                   <select className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
//                     <option>All</option>
//                     <option>1</option>
//                     <option>2</option>
//                     <option>3</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4 mb-4">
//                 <div>
//                   <label className="block text-[#666565] font-semibold mb-1">Adults</label>
//                   <select className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
//                     <option>All</option>
//                     <option>1</option>
//                     <option>2</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-[#666565] font-semibold mb-1">Children</label>
//                   <select className="w-full text-[#666565] border border-gray-300 rounded px-3 py-2">
//                     <option>All</option>
//                     <option>1</option>
//                     <option>2</option>
//                   </select>
//                 </div>
//               </div>
//                   <div className="mb-5">
//                   <label className="block text-[#666565] font-semibold mb-1">Sorted by</label>
//                   <select className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
//                     <option>All</option>
//                     <option>1</option>
//                     <option>2</option>
//                   </select>
//                 </div>
//                     <div className="input-wrap mb-3">
//               <label className="block text-[#666565] font-semibold mb-2">
//             Rent / Night (USD)
//             </label>

//       <div className="price-range-wrap">
//         <Range
//           step={10}
//           min={0}
//           max={1000}
//           values={values}
//           onChange={(vals) => setValues(vals)}
//           renderTrack={({ props, children }) => (
//             <div
//               {...props}
//               className="w-full h-2 bg-gray-300 rounded relative"
//             >
//               <div
//                 className="absolute h-2 bg-yellow-500 rounded"
//                 style={{
//                   left: `${((values[0] / 1000) * 100).toFixed(2)}%`,
//                   width: `${((values[1] - values[0]) / 1000) * 100}%`,
//                 }}
//               />
//               {children}
//             </div>
//           )}
//           renderThumb={({ props }) => (
//             <div
//               {...props}
//               className="h-5 w-5 bg-yellow-500 rounded-full shadow-lg"
//             />
//           )}
//         />
//       </div>

//       <div className="price-amount mt-2">
//         <input
//           type="text"
//           readOnly
//           value={`$${values[0]} - $${values[1]}`}
//           className="w-full p-2 border text-[#666565] border-gray-300 rounded text-center"
//         />
//       </div>
//     </div>

//     <div className="input-wrap mb-4">
//       <div className="checkboxes text-[#666565] space-y-2">
//         {amenities.map((item, index) => {
//           const isHidden = index >= 3 && !showMore;
//           return (
//             <p
//               key={item.id}
//               className={`${isHidden ? "hidden" : "block"} `}
//             >
//               <input
//                 type="checkbox"
//                 id={`amm${item.id}`}
//                 name="ammenities[]"
//                 value={item.id}
//                 className="mr-2 accent-yellow-500"
//               />
//               <label htmlFor={`amm${item.id}`} className="cursor-pointer">
//                 {item.label}
//               </label>
//             </p>
//           );
//         })}
//       </div>

//       <div className="more-ammenities mt-2">
//         <button
//           type="button"
//           className="text-[#007bff] hover:underline text-sm"
//           onClick={() => setShowMore(!showMore)}
//         >
//           {showMore ? "Show Less" : "More Amenities..."}
//         </button>
//       </div>
//     </div>

//               <button className="w-full bg-yellow-500 text-white font-bold py-4 text-xl uppercase rounded hover:bg-yellow-600 transition">
//                 Filter Rooms <FaLongArrowAltRight className="inline ml-2" />
//               </button>
//             </form>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }

// export default BreadCrumbRooms



// import React, { useState } from "react";
// import {
//   FaBed,
//   FaBath,
//   FaUsers,
//   FaChild,
//   FaLongArrowAltRight,
// } from "react-icons/fa";
// import { FaAngleDoubleRight } from "react-icons/fa";
// import { Range } from "react-range";
// import { Link } from "react-router-dom";

// function BreadCrumbRooms() {
//   const [values, setValues] = useState([0, 500]);
//   const [showMore, setShowMore] = useState(false);

//   const rooms = [
//     {
//       id: 43,
//       title: "Skyview Penthouse",
//       img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1640079042.jpg",
//       price: 200,
//       beds: 4,
//       baths: 3,
//       adults: 4,
//       children: 0,
//     },
//     {
//       id: 40,
//       title: "Grand Family",
//       img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623651255.jpg",
//       price: 80,
//       beds: 3,
//       baths: 2,
//       adults: 3,
//       children: 2,
//     },
//     {
//       id: 39,
//       title: "Classic Twin",
//       img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623650898.jpg",
//       price: 120,
//       beds: 3,
//       baths: 3,
//       adults: 1,
//       children: 0,
//     },
//      {
//     id: 38,
//     title: "Superior Family",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623650701.jpg",
//     price: 70,
//     beds: 4,
//     baths: 2,
//     adults: 2,
//     children: 2,
//    link:"/rooms/roomsDetail"
//   },
//    {
//     id: 36,
//     title: "King’s Court",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623650331.jpg",
//     price: 20,
//     beds: 4,
//     baths: 3,
//     adults: 1,
//     children: 0,
//    link:"/rooms/roomsDetail"
//   },
//    {
//     id: 37,
//      title: "Deluxe Queen",
//      img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623650538.jpg",
//      price: 100,
//      beds: 5,
//      baths: 3,
//      adults: 2,
//      children: 0,
//       link:"/rooms/roomsDetail"
//    },
//   ];

//   const amenities = [
//     { id: 10, label: "Free Wifi" },
//     { id: 11, label: "Parking" },
//     { id: 12, label: "Family Rooms" },
//     { id: 13, label: "Non Smoking Rooms" },
//     { id: 14, label: "Gym / Fitness Centre" },
//     { id: 15, label: "Pets Allowed" },
//     { id: 16, label: "Tea/Coffee Maker in All Rooms" },
//   ];
 
//   return (
//     <div>
//       {/* Breadcrumb */}
//       <section
//         className="relative h-72 bg-center bg-cover"
//         style={{
//           backgroundImage:
//             "url('https://php82.kreativdev.com/hotelia/demo/assets/img/1630136019.jpg')",
//         }}
//       >
//         <div className="absolute inset-0 bg-[#0f172b] opacity-70"></div>
//         <div className="relative container mx-auto text-center pt-20 text-white z-10">
//           <h1 className="text-7xl font-extrabold mb-2">Rooms</h1>
//           <ul className="flex justify-center items-center gap-2 text-lg">
//             <li>
//               <a href="#" className="hover:text-yellow-400">
//                 Home
//               </a>
//             </li>
//             <li>
//               <FaAngleDoubleRight />
//             </li>
//             <li>Rooms</li>
//           </ul>
//         </div>
//       </section>

//       {/* Rooms Listing */}
//       <section className="py-20 container mx-auto px-4 grid md:grid-cols-12 gap-8">
//         {/* Rooms Grid */}
//         <div className="md:col-span-8 grid md:grid-cols-2 gap-6" id="roomsGrid">
//           {rooms.map((room) => (
//             <div
//               key={room.id}
//               className="bg-white overflow-hidden shadow hover:shadow-2xl transition-shadow room-card flex flex-col"
//             >
//              <Link to="/roomsDetailPage" className="relative w-full h-56 md:h-80">
//                 <img
//                   src={room.img}
//                   alt={room.title}
//                   className="w-full h-full object-cover transform transition-transform duration-500 ease-in-out hover:scale-110 room-img"
//                 />
//                 <div className="absolute top-2 right-2 bg-[#fd7e14] text-white px-3 py-1 font-semibold">
//                   ${room.price} / Night
//                 </div>
//               </Link>

//               <div className="p-3 md:p-4">
//                 <h3 className="text-2xl font-bold mb-1 room-title">
//                   <Link to="/roomsDetailPage" className="hover:text-yellow-500">
//                     {room.title}
//                   </Link>
//                 </h3>
//                 <p className="text-gray-600  mb-1 room-desc">
//                   Lorem Ipsum is simply dummy text of the printing and typesetting
//                   industry.
//                 </p>
//                 <ul className="flex flex-wrap gap-4  text-gray-700 text-sm room-amenities">
//                   <li className="flex items-center gap-1">
//                     <FaBed className="text-[#fd7e14]" /> {room.beds} Beds
//                   </li>
//                   <li className="flex items-center gap-1">
//                     <FaBath className="text-[#fd7e14]" /> {room.baths} Baths
//                   </li>
//                   <li className="flex items-center gap-1">
//                     <FaUsers className="text-[#fd7e14]" /> {room.adults} Adults
//                   </li>
//                   {room.children > 0 && (
//                     <li className="flex items-center gap-1">
//                       <FaChild /> {room.children} Children
//                     </li>
//                   )}
//                 </ul>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Sidebar Filters */}
//         <div className="md:col-span-4 space-y-6 filter-sidebar">
//           <div className="bg-gray-100 p-6 rounded-lg shadow">
//             <h4 className="text-lg font-bold mb-4">Filters</h4>

//             <form>
//               {/* Date */}
//               <div className="mb-4">
//                 <label className="block text-[#666565] font-semibold mb-1">
//                   Check In / Out Date
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Dates"
//                   className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2"
//                 />
//               </div>

//               {/* Beds + Baths */}
//               <div className="mb-4 space-y-4">
//                 <div>
//                   <label className="block text-[#666565] font-semibold mb-1">
//                     Beds
//                   </label>
//                   <select className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
//                     <option>All</option>
//                     <option>1</option>
//                     <option>2</option>
//                     <option>3</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-[#666565] font-semibold mb-1">
//                     Baths
//                   </label>
//                   <select className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
//                     <option>All</option>
//                     <option>1</option>
//                     <option>2</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Adults + Children */}
//               <div className="grid grid-cols-2 gap-4 mb-4">
//                 <div>
//                   <label className="block text-[#666565] font-semibold mb-1">
//                     Adults
//                   </label>
//                   <select className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
//                     <option>All</option>
//                     <option>1</option>
//                     <option>2</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-[#666565] font-semibold mb-1">
//                     Children
//                   </label>
//                   <select className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
//                     <option>All</option>
//                     <option>1</option>
//                     <option>2</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Sort */}
//               <div className="mb-5">
//                 <label className="block text-[#666565] font-semibold mb-1">
//                   Sorted by
//                 </label>
//                 <select className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
//                   <option>All</option>
//                   <option>Name</option>
//                   <option>Price</option>
//                 </select>
//               </div>

//               {/* Price Range */}
//               <div className="mb-4">
//                 <label className="block text-[#666565] font-semibold mb-2">
//                   Rent / Night (USD)
//                 </label>

//                 <Range
//                   step={10}
//                   min={0}
//                   max={1000}
//                   values={values}
//                   onChange={(vals) => setValues(vals)}
//                   renderTrack={({ props, children }) => (
//                     <div
//                       {...props}
//                       className="w-full h-2 bg-gray-300 rounded relative"
//                     >
//                       <div
//                         className="absolute h-2 bg-yellow-500 rounded"
//                         style={{
//                           left: `${((values[0] / 1000) * 100).toFixed(2)}%`,
//                           width: `${((values[1] - values[0]) / 1000) * 100}%`,
//                         }}
//                       />
//                       {children}
//                     </div>
//                   )}
//                   renderThumb={({ props }) => (
//                     <div
//                       {...props}
//                       className="h-5 w-5 bg-yellow-500 rounded-full shadow-lg"
//                     />
//                   )}
//                 />

//                 <input
//                   type="text"
//                   readOnly
//                   value={`$${values[0]} - $${values[1]}`}
//                   className="w-full p-2 border text-[#666565] border-gray-300 rounded mt-2 text-center"
//                 />
//               </div>

//               {/* Amenities */}
//               <div className="mb-4">
//                 {amenities.map((item, index) => {
//                   const hide = index >= 3 && !showMore;
//                   return (
//                     <p key={item.id} className={`${hide ? "hidden" : "block"}`}>
//                       <input type="checkbox" className="mr-2 accent-yellow-500" />
//                       {item.label}
//                     </p>
//                   );
//                 })}

//                 <button
//                   type="button"
//                   className="text-blue-600 text-sm mt-2"
//                   onClick={() => setShowMore(!showMore)}
//                 >
//                   {showMore ? "Show Less" : "More Amenities..."}
//                 </button>
//               </div>

//               {/* Button */}
//               {/* <button className="w-full bg-yellow-500 text-white font-bold py-1 text-xl uppercase rounded hover:bg-yellow-600 transition">
//                 Filter Rooms <FaLongArrowAltRight className="inline ml-2" />
//               </button> */}
//        <div className="flex justify-center">
//        <button className="inline-flex items-center bg-yellow-500 text-white px-4 py-2 text-xl font-bold uppercase rounded hover:bg-yellow-600 transition">
//        Filter Rooms
//        <FaLongArrowAltRight className="ml-2" />
//       </button>
//       </div>


//             </form>
//           </div>
//         </div>
//       </section>

//       {/* MEDIA QUERIES */}
//       <style>
//         {`
//           /* Desktop default */
//           .filter-sidebar {
//             order: 0;
//           }

//           /* 425px */
//           @media (max-width: 425px) {
//             #roomsGrid { order: 1; }
//             .filter-sidebar { order: 2; margin-top: 20px; }

//             .room-img { height: 180px !important; }
//             .room-title { font-size: 18px; }
//             .room-desc { font-size: 13px; }
//             .room-amenities { font-size: 12px; }
//           }

//           /* 375px */
//           @media (max-width: 375px) {
//             #roomsGrid { order: 1; }
//             .filter-sidebar { order: 2; }

//             .room-img { height: 160px !important; }
//             .room-title { font-size: 16px; }
//             .room-desc { font-size: 12px; }
//             .room-amenities { font-size: 11px; }
//           }

//           /* 320px */
//           @media (max-width: 320px) {
//             #roomsGrid { order: 1; }
//             .filter-sidebar { order: 2; }

//             .room-img { height: 130px !important; }
//             .room-title { font-size: 14px; }
//             .room-desc { font-size: 11px; }
//             .room-amenities { font-size: 10px; }
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// export default BreadCrumbRooms;














import React, { useState, useEffect } from "react";

import {
  FaBed,
  FaBath,
  FaUsers,
  FaChild,
  FaLongArrowAltRight,
} from "react-icons/fa";
import { FaAngleDoubleRight } from "react-icons/fa";
import { Range } from "react-range";
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function BreadCrumbRooms() {
  const BASE_URL ="https://hms.itscripto.com/uploads/rooms/";
  const [values, setValues] = useState([0, 500]);
  const [showMore, setShowMore] = useState(false);
//  const [roomsData, setRoomsData] = useState(null);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [open, setOpen] = useState(false);
const [allRooms, setAllRooms] = useState(null);       // original
const [filteredRooms, setFilteredRooms] = useState(null); // filtered

  // const rooms = [
  //   {
  //     id: 43,
  //     title: "Skyview Penthouse",
  //     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1640079042.jpg",
  //     price: 200,
  //     beds: 4,
  //     baths: 3,
  //     adults: 4,
  //     children: 0,
  //   },
  //   {
  //     id: 40,
  //     title: "Grand Family",
  //     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623651255.jpg",
  //     price: 80,
  //     beds: 3,
  //     baths: 2,
  //     adults: 3,
  //     children: 2,
  //   },
  //   {
  //     id: 39,
  //     title: "Classic Twin",
  //     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623650898.jpg",
  //     price: 120,
  //     beds: 3,
  //     baths: 3,
  //     adults: 1,
  //     children: 0,
  //   },
  //    {
  //   id: 38,
  //   title: "Superior Family",
  //   img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623650701.jpg",
  //   price: 70,
  //   beds: 4,
  //   baths: 2,
  //   adults: 2,
  //   children: 2,
  //  link:"/rooms/roomsDetail"
  // },
  //  {
  //   id: 36,
  //   title: "King’s Court",
  //   img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623650331.jpg",
  //   price: 20,
  //   beds: 4,
  //   baths: 3,
  //   adults: 1,
  //   children: 0,
  //  link:"/rooms/roomsDetail"
  // },
  //  {
  //   id: 37,
  //    title: "Deluxe Queen",
  //    img: "https://php82.kreativdev.com/hotelia/demo/assets/img/rooms/1623650538.jpg",
  //    price: 100,
  //    beds: 5,
  //    baths: 3,
  //    adults: 2,
  //    children: 0,
  //     link:"/rooms/roomsDetail"
  //  },
  // ];

  const amenities = [
    { id: 10, label: "Free Wifi" },
    { id: 11, label: "Parking" },
    { id: 12, label: "Family Rooms" },
    { id: 13, label: "Non Smoking Rooms" },
    { id: 14, label: "Gym / Fitness Centre" },
    { id: 15, label: "Pets Allowed" },
    { id: 16, label: "Tea/Coffee Maker in All Rooms" },
  ];

  useEffect(() => {
    fetch("https://hms.itscripto.com/api/rooms")
      .then((res) => res.json())
      .then((result) => {
      setAllRooms(result);      // ✅ SAFE
        console.log("Rooms data:", result);
      })
      .catch((err) => console.log("API ERROR:", err));
  }, []);
 


  const [filters, setFilters] = useState({
  beds: "",
  baths: "",
  adults: "",
  childern:"",
  sort_by: "",
  min_price: values[0],
  max_price: values[1],
});

const [loading, setLoading] = useState(false);


const handleFilterChange = (e) => {
  const { name, value } = e.target;
  setFilters({ ...filters, [name]: value });
};

// price range update
useEffect(() => {
  setFilters((prev) => ({
    ...prev,
    min_price: values[0],
    max_price: values[1],
  }));
}, [values]);


const handleFilterSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  console.log("my fileds",filters)

  try {
    const response = await fetch(
      "https://hms.itscripto.com/api/filter",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(filters),
      }
    );

    const result = await response.json();

    if (response.ok) {
      setFilteredRooms(result);   // ✅ ONLY filtered data
      console.log("data is here plz note down :",result)
    } else {
      console.error("Filter error:", result);
    }
  } catch (error) {
    console.error("API error:", error);
  } finally {
    setLoading(false);
  }
};
const roomsToShow =
  filteredRooms?.data?.length
    ? filteredRooms.data
    : allRooms?.data || [];

  return (
    <div>
      {/* Breadcrumb */}
      <section
        className="relative h-72 bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://php82.kreativdev.com/hotelia/demo/assets/img/1630136019.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#0f172b] opacity-70"></div>
        <div className="relative container mx-auto text-center pt-20 text-white z-10">
          <h1 className="text-7xl font-extrabold mb-2">Rooms</h1>
          <ul className="flex justify-center items-center gap-2 text-lg">
            <li>
              <a href="#" className="hover:text-yellow-400">
                Home
              </a>
            </li>
            <li>
              <FaAngleDoubleRight />
            </li>
            <li>Rooms</li>
          </ul>
        </div>
      </section>

      {/* Rooms Listing */}
      <section className="py-20 container mx-auto px-4 grid md:grid-cols-12 gap-8">
        {/* Rooms Grid */}
       {roomsToShow.length > 0 && (
  <div className="md:col-span-8 grid md:grid-cols-2 gap-6" id="roomsGrid">
    {roomsToShow.map((room) => (
      <div
        key={room.id}
        className="bg-white overflow-hidden max-h-[580px]  shadow hover:shadow-2xl transition-shadow room-card flex flex-col"
      >
        <Link to={`/roomsDetailPage/${room.id}`} className="relative w-full h-56 md:h-80">
          <img
            src={`${BASE_URL}${room.images[0]?.image}`}
            alt={room.room_type}
            className="w-full h-full object-cover hover:scale-110 transition-transform"
          />
          <div className="absolute top-2 right-2 bg-[#fd7e14] text-white px-3 py-1 font-semibold">
            ${room.price} / Night
          </div>
        </Link>

        <div className="py-6  md:p-4">
          <h3 className="text-2xl pt-7 font-bold mb-1">
            {room.room_type}
          </h3>

          <p className="text-gray-600 mb-2 py-5 text-xl">
            {room.details.slice(0, 90)}...
          </p>

          <ul className="flex flex-wrap gap-4 -mt-9 pt-10 mx-4 text-gray-700 text-[17px] justify-between">
            <li><FaBed className="text-[#fd7e14]" /> {room.bedrooms} Beds</li>
            <li><FaBath className="text-[#fd7e14]" /> {room.bathrooms} Baths</li>
            <li><FaUsers className="text-[#fd7e14]" /> {room.adults} Adults</li>

            {room.kids > 0 && (
              <li><FaChild /> {room.kids} Children</li>
            )}
          </ul>
        </div>
      </div>
    ))}
  </div>
         )}
        {/* Sidebar Filters */}
        <div className="md:col-span-4 space-y-6 filter-sidebar">
          <div className="bg-gray-100 p-6 rounded-lg shadow">
            <h4 className="text-lg font-bold mb-4">Filters</h4>

             <form onSubmit={handleFilterSubmit}>
              {/* Date */}
              {/* <div className="mb-4">
                <label className="block text-[#666565] font-semibold mb-1">
                  Check In / Out Date
                </label>
                <input
                  type="text"
                  placeholder="Dates"
                  className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2"
                />
              </div> */}
    <div className="mb-4 relative">
  <label className="text-[#666565] font-semibold mb-1 block">
    Check In / Check Out
  </label>

  {/* Input field */}
  <input
    type="text"
    readOnly
    onClick={() => setOpen(true)}   // 👈 DIRECT OPEN
    value={
      startDate && endDate
        ? `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`
        : ""
    }
    placeholder="Select check-in and check-out"
    className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2 cursor-pointer bg-white"
  />

  {/* Calendars */}
  {open && (
    <div className="absolute left-0 top-full mt-2 z-50 bg-white border p-4 rounded shadow flex gap-4">
      <div>
        <label className="block text-sm mb-1">Check-in</label>
        <DatePicker
          selected={startDate}
          onChange={(date) => setStartDate(date)}
          selectsStart
          startDate={startDate}
          endDate={endDate}
          inline   // 👈 IMPORTANT
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Check-out</label>
        <DatePicker
          selected={endDate}
          onChange={(date) => setEndDate(date)}
          selectsEnd
          startDate={startDate}
          endDate={endDate}
          minDate={startDate}
          inline   // 👈 IMPORTANT
        />
      </div>
    </div>
  )}
</div>

              {/* Beds + Baths */}
              <div className="mb-4 space-y-4">
                <div>
                  <label className="block text-[#666565] font-semibold mb-1">
                    Beds
                  </label>
                  
                  <select name="beds"
                    onChange={handleFilterChange}
                    className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
                    <option value="">All</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#666565] font-semibold mb-1">
                    Baths
                  </label>
                  <select name="baths"
                    onChange={handleFilterChange}
                   className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
                    <option value="">All</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                  </select>
                </div>
              </div>

              {/* Adults + Children */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-[#666565] font-semibold mb-1">
                    Adults
                  </label>
                  <select 
                  name="adults"
                    onChange={handleFilterChange}
                  className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
                    <option value="">All</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#666565] font-semibold mb-1">
                    Children
                  </label>
                  <select name="childern"
                    onChange={handleFilterChange}
                   className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
                    <option value="">All</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                  </select>
                </div>
              </div>

              {/* Sort */}
              <div className="mb-5">
                <label className="block text-[#666565] font-semibold mb-1">
                  Sorted by
                </label>
                <select 
                 name="sort_by"              // ✅ REQUIRED
                 onChange={handleFilterChange} 
                className="w-full border text-[#666565] border-gray-300 rounded px-3 py-2">
                  <option value="">All</option>
                  <option value="latest rooms">Latest Rooms</option>
                  <option value="oldest rooms">Oldest Rooms</option>
                   <option value="rent:Low to high">Rent:Low to high </option>
                  <option value="rent:high to low">Rent:high to low</option>

                </select>
              </div>

              {/* Price Range */}
              <div className="mb-4">
                <label className="block text-[#666565] font-semibold mb-2">
                  Rent / Night (USD)
                </label>

                <Range
                  step={10}
                  min={0}
                  max={1000}
                  values={values}
                  onChange={(vals) => setValues(vals)}
                  renderTrack={({ props, children }) => (
                    <div
                      {...props}
                      className="w-full h-2 bg-gray-300 rounded relative"
                    >
                      <div
                        className="absolute h-2 bg-yellow-500 rounded"
                        style={{
                          left: `${((values[0] / 1000) * 100).toFixed(2)}%`,
                          width: `${((values[1] - values[0]) / 1000) * 100}%`,
                        }}
                      />
                      {children}
                    </div>
                  )}
                  renderThumb={({ props }) => (
                    <div
                      {...props}
                      className="h-5 w-5 bg-yellow-500 rounded-full shadow-lg"
                    />
                  )}
                />

                <input
                  type="text"
                  readOnly
                  value={`$${values[0]} - $${values[1]}`}
                  className="w-full p-2 border text-[#666565] border-gray-300 rounded mt-2 text-center"
                />
              </div>

              {/* Amenities */}
              <div className="mb-4">
                {amenities.map((item, index) => {
                  const hide = index >= 3 && !showMore;
                  return (
                    <p key={item.id} className={`${hide ? "hidden" : "block"}`}>
                      <input type="checkbox" className="mr-2 accent-yellow-500" />
                      {item.label}
                    </p>
                  );
                })}

                <button
                  type="button"
                  className="text-blue-600 text-sm mt-2"
                  onClick={() => setShowMore(!showMore)}
                >
                  {showMore ? "Show Less" : "More Amenities..."}
                </button>
              </div>

              {/* Button */}
              {/* <button className="w-full bg-yellow-500 text-white font-bold py-1 text-xl uppercase rounded hover:bg-yellow-600 transition">
                Filter Rooms <FaLongArrowAltRight className="inline ml-2" />
              </button> */}
       <div className="flex justify-center">
       <button
         type="submit"
     disabled={loading}
    className="inline-flex items-center bg-yellow-500 text-white px-4 py-2 text-xl font-bold uppercase rounded hover:bg-yellow-600 transition">
       Filter Rooms
         {loading ? "Filtering..." : "Filter Rooms"}
       <FaLongArrowAltRight className="ml-2" />
      </button>
      </div>


            </form>
          </div>
        </div>
      </section>

      {/* MEDIA QUERIES */}
      <style>
        {`
          /* Desktop default */
          .filter-sidebar {
            order: 0;
          }

          /* 425px */
          @media (max-width: 425px) {
            #roomsGrid { order: 1; }
            .filter-sidebar { order: 2; margin-top: 20px; }

            .room-img { height: 180px !important; }
            .room-title { font-size: 18px; }
            .room-desc { font-size: 13px; }
            .room-amenities { font-size: 12px; }
          }

          /* 375px */
          @media (max-width: 375px) {
            #roomsGrid { order: 1; }
            .filter-sidebar { order: 2; }

            .room-img { height: 160px !important; }
            .room-title { font-size: 16px; }
            .room-desc { font-size: 12px; }
            .room-amenities { font-size: 11px; }
          }

          /* 320px */
          @media (max-width: 320px) {
            #roomsGrid { order: 1; }
            .filter-sidebar { order: 2; }

            .room-img { height: 130px !important; }
            .room-title { font-size: 14px; }
            .room-desc { font-size: 11px; }
            .room-amenities { font-size: 10px; }
          }
        `}
      </style>
    </div>
  );
}

export default BreadCrumbRooms;
