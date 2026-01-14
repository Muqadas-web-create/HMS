// import React from "react";
// import { 
//   FaBed, FaBath, FaUsers, FaCalendarAlt, FaMoon, FaHome, FaUser, 
//   FaPhone, FaEnvelope,FaChild, FaLongArrowAltRight 
// } from "react-icons/fa";
// import { useState } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
// import "react-datepicker/dist/react-datepicker.css";
// import DatePicker from "react-datepicker";
// import {  forwardRef } from "react";
// import { Link } from "react-router-dom";

// // Import images
// import roomImg1 from "../../img/rooms/slider_images/688f21727ea27.jpg";
// import roomImg2 from "../../img/rooms/slider_images/688f21727f8a5.jpg";
// import deluxeQueenImg from "../../img/rooms/1623650538.jpg";
// import superiorFamilyImg from "../../img/rooms/1623650701.jpg";
// import couplesDeluxeImg from "../../img/rooms/1623648535.jpg";

// import Tabs from '../TabsDetailPage/Tabs'
// export default function RoomDetailCards() {
//    const images = [roomImg1, roomImg2];
//      const [startDate, setStartDate] = useState(null);

//   // const [activeImage, setActiveImage] = useState(images[0]);
//   const [activeIndex, setActiveIndex] = useState(0);
//  const prevImage = () => {
//     setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
//   };

//   const nextImage = () => {
//     setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
//   };
//     const rooms = [
//     { 
//       id: 1, 
//       name: "Deluxe Queen", 
//       description: "There are many variations...", 
//       price: 100, 
//       beds: 5, 
//       baths: 3, 
//       adults: 2, 
//       children: 0, 
//       img: deluxeQueenImg 
//     },
//     { 
//       id: 2, 
//       name: "Superior Family", 
//       description: "Lorem Ipsum is simply...", 
//       price: 70, 
//       beds: 4, 
//       baths: 2, 
//       adults: 2, 
//       children: 2, 
//       img: superiorFamilyImg 
//     },
//     { 
//       id: 3, 
//       name: "Couple's Deluxe", 
//       description: "There are many variations...", 
//       price: 20, 
//       beds: 2, 
//       baths: 2, 
//       adults: 1, 
//       children: 2, 
//       img: couplesDeluxeImg 
//     }
//   ];


//    const CustomInput = forwardRef(({ value, onClick, placeholder }, ref) => (
//     <div className="relative">
//       <input
//         type="text"
//         readOnly
//         value={value || ""}
//         onClick={onClick}
//         ref={ref}
//         placeholder={placeholder}
//         className="lg:w-[335px] border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold px-3 py-4"
//       />
//       <FaCalendarAlt
//         className="absolute right-3 top-3 text-[#FEA116] cursor-pointer"
//         onClick={onClick}
//       />
//     </div>
//   ));


  
//   return (
//     <>
//     <section className="py-[130px]">
//       <div className="container mx-auto px-4">
//         <div className="flex flex-wrap -mx-4">
//           {/* Room Details */}
//           <div className="w-full lg:w-8/12 px-4">
//             <div className="room-details">
//          <div className="mb-4">
//       {/* Main Image Wrapper */}
//       <div className="relative group mx-7">
//         {/* Main Image */}
//          <a
//          href={images[activeIndex]}
//          target="_blank"
//           rel="noopener noreferrer"
//   >
//         <img
//           src={images[activeIndex]}
//           alt="Room"
//           className="rounded w-full h-[500px] object-cover"
//         />
//       </a>
//         {/* Price Tag */}
//         <div className="absolute top-2 right-2 bg-yellow-500 text-white px-3 py-1 rounded">
//           $200 / Night
//         </div>

//         {/* Left Arrow */}
//         <button
//           onClick={prevImage}
//           className="absolute left-2 top-1/2 -translate-y-1/2 
//                      bg-[#0F172B] text-white p-2  opacity-0 
//                      group-hover:opacity-100 transition"
//         >
//           <FaChevronLeft />
//         </button>

//         {/* Right Arrow */}
//         <button
//           onClick={nextImage}
//           className="absolute right-2 top-1/2 -translate-y-1/2 
//                      bg-[#0F172B] text-white p-2  opacity-0 
//                      group-hover:opacity-100 transition"
//         >
//           <FaChevronRight />
//         </button>
//       </div>

//       {/* Thumbnails */}
//       <div className="flex gap-3 mt-3  justify-center">
//         {images.map((img, index) => (
//           <img
//             key={index}
//             src={img}
//             alt="Thumbnail"
//             onClick={() => setActiveIndex(index)}
//             className={`w-20 h-16 rounded cursor-pointer border-2 object-cover 
//               ${activeIndex === index ? "border-yellow-500" : "border-transparent"}`}
//           />
//         ))}
//       </div>
//         </div>
//               {/* Room Info */}
//               <h2 className="text-3xl font-bold mb-2">Skyview Penthouse</h2>
//               <ul className="flex space-x-7 text-gray-600 mb-4">
//                 <li className="flex items-center gap-2"><FaBed className="mr-1 text-[#FEA116]" />4 Beds</li>
//                 <li className="flex items-center gap-2"><FaBath className="mr-1 text-[#FEA116]" />3 Baths</li>
//                 <li className="flex items-center gap-2"><FaUsers className="mr-1 text-[#FEA116]" />4 Adults</li>
//               </ul>

//               {/* Tabs */}
//             <Tabs/>
//             </div>
//           </div>

//           {/* Sidebar */}
    
//           <div className=" lg:w-4/12 bg-[#dce4eb]  mt-6 lg:mt-0 relative">
//             <div className=" overflow-hidden ">
//     {/* Full-width header */}
//       <div className=" w-full">
//         <h4 className="bg-[#FEA116] w-[100%] py-4  text-center text-white text-2xl font-bold sticky top-0 z-50">
//         <span className="relative top-0 block">$200 / Night</span>
//         </h4>
//      </div>

//          <div className="bg-yellow-100 mt-3  px-4 text-yellow-800 mx-7 py-4 rounded mb-4">
//                You are now booking as a guest. if you want to log in before booking, then please 
//                <span className="text-[#007bff]"> Click Here</span>
//               </div>

//               <form>
//                 <div className="mb-3 mx-8">
//               <DatePicker
//              selected={startDate}
//              onChange={(date) => setStartDate(date)}
//              placeholderText="Check In / Out Date"
//              customInput={<CustomInput />}
//            />
//             </div>

//                 <div className="mb-3  mx-8  relative">
//                   <input type="text" placeholder="Number of Nights" className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold px-3 py-4" />
//                   <FaMoon className="absolute right-3 top-2 text-[#FEA116]" />
//                 </div>
//                 <div className="text-[#007bff] text-[14px] mx-4 pl-4 my-3 ">Number of nights will be calculated based on <br /> checkin & checkout date</div>
//                 <div className="mb-3 mx-8  relative">
//                   <input type="text" placeholder="1" className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold px-3 py-4" />
//                   <FaHome className="absolute right-3 top-2 text-[#FEA116]" />
//                 </div>
//                 <div className="text-[#007bff] text-[14px] pl-8 my-3 ">Number of Rooms</div>
//                 <div className="flex mx-8  gap-2 mb-3">
//                   <div className="w-1/2 relative">
//                     <input type="text" placeholder="Adults" className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold  px-3 py-4" />
//                     <FaUsers className="absolute right-3 top-2 text-[#FEA116]" />
//                   </div>
//                   <div className="w-1/2 mx-8  relative">
//                     <input type="text" placeholder="Children" className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold px-3 py-4" />
//                     <FaUsers className="absolute right-3 top-2 text-[#FEA116]" />
//                   </div>
//                 </div>
//                 <div className="mb-3 mx-8  relative">
//                   <input type="text" placeholder="Full Name" className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold px-3 py-4" />
//                   <FaUser className="absolute right-3 top-2 text-[#FEA116]" />
//                 </div>
//                 <div className="mb-3 mx-8  relative">
//                   <input type="text" placeholder="Phone" className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold  px-3 py-4" />
//                   <FaPhone className="absolute right-3 top-2 text-[#FEA116]" />
//                 </div>
//                 <div className="mb-3  mx-8 relative">
//                   <input type="email" placeholder="Email" className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none  font-bold px-3 py-4" />
//                   <FaEnvelope className="absolute right-3 top-2 text-[#FEA116]" />
//                 </div>
//                   <div className="mb-3 flex  mx-8 relative">
//                   <input type="text" placeholder="Enter Your Coupon" className="w-full border focus:outline-none py-4 px-3 font-bold placeholder-[#6c757d] rouded-md " />
//                   <button className="bg-[#fd7e14] uppercase text-white  font-bold text-nowrap px-3 py-2">Apply  </button>
//                 </div>

//                 <div className="flex flex-col space-y-2 pt-3 text-[#343a40] font-bold pl-8">
//                     <div  className="flex justify-between">Total Rent Room<span className="mr-10">0$</span></div>
//                     <div className="flex justify-between">Discount (-) <span className="mr-10">$0</span></div>
//                      <div className="flex justify-between">SubTotal (-) <span className="mr-10">$0</span></div>
//                      <div className="flex justify-between">Tax (+5.00%) <span className="mr-10">0$</span></div>
//                      <div className="flex justify-between">Total <span className="mr-10">0$</span></div>
//                      <div className="flex justify-between">Paying Amount <span className="mr-10">0$</span></div>
//                      <div className="flex justify-between">Due <span className="mr-10">0$</span></div>
//                 </div>
//                 <div className="mb-3 flex  pt-9 mx-8 relative">
//                 <button className="w-full   bg-[#fd7e14] uppercase  font-bold text-white py-3  hover:bg-[#0F172B] flex items-center justify-center">
//                   Book Now <FaLongArrowAltRight className="ml-2" />
//                 </button>
//                  </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//       {/* cards */}
//     <section>
//       <div className="container pt-11 mx-auto px-4">       

//         {/* Only 3 Cards Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {rooms.map((room) => (
//             <div key={room.id} className="bg-white shadow-lg overflow-hidden relative">

//               {/* Image */}
//               <img
//                 src={room.img}
//                 alt={room.name}
//                 className="w-full h-64 object-cover"
//               />

//               {/* Price Badge */}
//               <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded">
//                 ${room.price} / Night
//               </div>

//               {/* Content */}
//               <div className="p-6 py-10">
//                 <h4 className="text-2xl font-extrabold mb-2">{room.name}</h4>

//                 <p className="text-gray-600 font-semibold mb-4">
//                   {room.description}
//                 </p>

//                 {/* Icons */}
//                 <ul className="flex flex-wrap gap-6 text-gray-500 text-sm pt-3">
//                   <li className="flex flex-col items-center">
//                     <FaBed className="text-[#FEA116]" /> {room.beds}
//                     <span>Beds</span>
//                   </li>

//                   <li className="flex flex-col items-center">
//                     <FaBath className="text-[#FEA116]" /> {room.baths}
//                     <span>Baths</span>
//                   </li>

//                   <li className="flex flex-col items-center">
//                     <FaUser className="text-[#FEA116]" /> {room.adults}
//                     <span>Adults</span>
//                   </li>

//                   {room.children > 0 && (
//                     <li className="flex flex-col items-center">
//                       <FaChild className="text-[#FEA116]" /> {room.children}
//                       <span>Children</span>
//                     </li>
//                   )}
//                 </ul>
//               </div>

//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//     </section>
//     </>
//   );
// }









import { 
  FaBed, FaBath, FaUsers, FaCalendarAlt, FaMoon, FaHome, FaUser, 
  FaPhone, FaEnvelope,FaChild, FaLongArrowAltRight 
} from "react-icons/fa";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";
import { Link } from "react-router-dom";
// import userImg from "../../img/users/1668590377.png";
import React, { useState, useEffect, forwardRef } from "react";
import { useParams } from "react-router-dom";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


// Import images
import roomImg1 from "../../img/rooms/slider_images/688f21727ea27.jpg";
import roomImg2 from "../../img/rooms/slider_images/688f21727f8a5.jpg";
// import deluxeQueenImg from "../../img/rooms/1623650538.jpg";
// import superiorFamilyImg from "../../img/rooms/1623650701.jpg";
// import couplesDeluxeImg from "../../img/rooms/1623648535.jpg";

import Tabs from '../TabsDetailPage/Tabs'
import Rooms from "../../pages/Rooms";
import Reviews from "../Reviews/Reviews";
export default function RoomDetailCards() {
  const { id } = useParams();
console.log("Room ID from URL:", id);
const [preview, setPreview] = useState(null);

     const [startDate, setStartDate] = useState(null);
       const [activeTab, setActiveTab] = useState("desc");
     // roomsdetails cards ka data hai yai carasoul mai 
     const BASE_URL = "https://hms.itscripto.com/uploads/rooms/";
const [roomsDetail, setRoomsDetail] = useState(null);
const [images, setImages] = useState([]);
const [activeIndex, setActiveIndex] = useState(0);
// yai sidebar k liyai hum render keray hain 
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
    const [myData, setMyData] = useState([]);

// yai bhi sidebar ka form hai 
  const [formData, setFormData] = useState({
    room_id: null,
    check_in: null,
    check_out: null,
    rooms: 1,
    adults: "",
    children: "",
    name: "",
    phone: "",
    email: "",
    coupon: ""
  });



  // const [activeImage, setActiveImage] = useState(images[0]);
 const prevImage = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };
  //   const rooms = [
  //   { 
  //     id: 1, 
  //     name: "Deluxe Queen", 
  //     description: "There are many variations...", 
  //     price: 100, 
  //     beds: 5, 
  //     baths: 3, 
  //     adults: 2, 
  //     children: 0, 
  //     img: deluxeQueenImg 
  //   },
  //   { 
  //     id: 2, 
  //     name: "Superior Family", 
  //     description: "Lorem Ipsum is simply...", 
  //     price: 70, 
  //     beds: 4, 
  //     baths: 2, 
  //     adults: 2, 
  //     children: 2, 
  //     img: superiorFamilyImg 
  //   },
  //   { 
  //     id: 3, 
  //     name: "Couple's Deluxe", 
  //     description: "There are many variations...", 
  //     price: 20, 
  //     beds: 2, 
  //     baths: 2, 
  //     adults: 1, 
  //     children: 2, 
  //     img: couplesDeluxeImg 
  //   }
  // ];

  
   // yai bhi sidebar k liyai hai 
   const CustomInput = forwardRef(({ value, onClick, placeholder }, ref) => (
    <div className="relative">
      <input
        type="text"
        readOnly
        value={value || ""}
        onClick={onClick}
        ref={ref}
        placeholder={placeholder}
        className="lg:w-[335px] border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold px-3 py-4"
      />
      <FaCalendarAlt
        className="absolute right-3 top-3 text-[#FEA116] cursor-pointer"
        onClick={onClick}
      />
    </div>
  ));
// for cards
   const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    arrows: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };
  const repeatedRooms =
    myData.length >= 3 ? myData : [...myData, ...myData, ...myData];


   // API Call for cards only 
  useEffect(() => {
    fetch("https://hms.itscripto.com/api/rooms")
      .then((res) => res.json())
      .then((result) => setMyData(result.data || []))
      .catch((err) => console.log("API ERROR:", err));
  }, []);

// yai hamaray pass  image slider or baki usk nichay animities ki api hai jo data hai 
//  useEffect(() => {
//     console.log(" Fetching room details for ID:", id);
//   fetch(`https://hms.itscripto.com/api/rooms/6`)
//     .then(res => res.json())
//     .then(result => {
//       const room = result.data;
//       console.log(" Room Object:", room);
//       setRoomsDetail(room);
//       console.log("roomsdetailscards:",result)

//       if (room.images && room.images.length > 0) {
//         setImages(room.images.map(img => BASE_URL + img.image));
//         console.log(" Room Images:", imgs);
//       }
//     })
//     .catch(err => console.log("API ERROR:", err));
// }, [id]);
// useEffect(() => {
//   setPreview({
//     room_rent: 100,
//     discount: 10,
//     subtotal: 90,
//     tax: 5,
//     total: 95,
//     payable: 95,
//     due: 0,
//   });
// }, []);

// Update preview whenever formData changes
const nights =
  formData.check_in && formData.check_out
    ? Math.max(
        1,
        (formData.check_out - formData.check_in) / (1000 * 60 * 60 * 24)
      )
    : 1;

useEffect(() => {
  if (!formData.rooms) return;

  const roomPrice = 100; // you can use roomsDetail?.price instead
  const discount = 10; // coupon logic here
  const subtotal = roomPrice * formData.rooms * nights - discount;
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + tax;
  const payable = total;
  const due = 0;

  setPreview({
    room_rent: roomPrice * formData.rooms * nights,
    discount,
    subtotal,
    tax,
    total,
    payable,
    due,
  });
}, [
  formData.rooms,
  formData.adults,
  formData.children,
  formData.coupon,
  formData.check_in,
  formData.check_out,
]);

useEffect(() => {
  if (!id) return;

  fetch(`https://hms.itscripto.com/api/rooms/${id}`)
    .then(res => res.json())
    .then(result => {
      const room = result.data;
      console.log("rooms details data ",result)
      setRoomsDetail(room);

      // 🔥 MOST IMPORTANT LINE
      setFormData(prev => ({
        ...prev,
        room_id: room.id
      }));

      if (room.images?.length) {
        setImages(room.images.map(img => BASE_URL + img.image));
        setActiveIndex(0);
      }
    })
    .catch(err => console.error("ROOM API ERROR:", err));
}, [id]);


// ab hum isk side bar ki api per kaam kerayn  gay post ki use kerayn gay usk liyai hum post method use keray hain 
// useEffect(() => {
//   if (!id) return;

//   fetch(`https://hms.itscripto.com/api/rooms/${id}`)
//     .then(res => res.json())
//     .then(result => {
//       const room = result.data;
//     console.log("ROOM ID FROM URL:", id);
//   console.log("FORM DATA ROOM ID:", formData.room_id);

//       setRoomsDetail(room);
     
//       setFormData(prev => ({
//         ...prev,
//         room_id: room.id
//       }));

//       if (room.images?.length) {
//         setImages(room.images.map(img => BASE_URL + img.image));
//         setActiveIndex(0);
//       }
//     })
//     .catch(console.log);
// }, [id]);

// yai  post ki hai 
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setErrorMsg("");
console.log("Preview Button Clicked");
  console.log(" Form Data Before Submit:", formData);
  // 🔴 Frontend validation (important)
  if (!formData.room_id) {
    setErrorMsg("Room not selected");
    setLoading(false);
    return;
  }

  if (!formData.check_in || !formData.check_out) {
    setErrorMsg("Please select check-in & check-out dates");
    setLoading(false);
    return;
  }

  const payload = {
    room_id: formData.room_id,
    check_in: formData.check_in.toISOString().split("T")[0],
    check_out: formData.check_out.toISOString().split("T")[0],
    rooms: Number(formData.rooms),
    adults: Number(formData.adults || 0),
    children: Number(formData.children || 0),
    name: formData.name,
    phone: formData.phone,
    email: formData.email,
    coupon: formData.coupon || null
  };

  console.log("📤 PREVIEW PAYLOAD:", payload);

  try {
    const res = await fetch(
      "https://hms.itscripto.com/api/booking/preview",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );

    const result = await res.json();

    console.log("📥 PREVIEW RESPONSE:", result);
    console.log("PREVIEW INPUT DATA:", formData);


    if (!res.ok) {
      setErrorMsg(result.message || "Preview failed");
      return;
    }

    setPreview(result.data);

  } catch (err) {
    console.error("PREVIEW ERROR:", err);
    setErrorMsg("Something went wrong");
  } finally {
    setLoading(false);
  }
};


//  const handleSubmit = async (e) => {
//   e.preventDefault();
//   setLoading(true);
//   setErrorMsg("");

  
//   try {
//     const res = await fetch(
//       "https://hms.itscripto.com/api/booking/preview",
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           ...formData,
//           check_in: formData.check_in?.toISOString().split("T")[0],
//           check_out: formData.check_out?.toISOString().split("T")[0],
//         })
//       }
//     );

//     const result = await res.json();

//     if (res.ok) setPreview(result.data);
//     else setErrorMsg(result.message);
//     console.log("POST DATA:", {
//    ...formData,
//   check_in: formData.check_in,
//   check_out: formData.check_out,
// });


//   } catch {
//     setErrorMsg("Something went wrong");
//   } finally {
//     setLoading(false);
//   }
// };


// const nights =
//   formData.check_in && formData.check_out
//     ? Math.max(
//         0,
//         (formData.check_out - formData.check_in) / (1000 * 60 * 60 * 24)
//       )
//     : 0;

// const handleDateChange = (dates) => {
//   const [start, end] = dates;
//   console.log("DATES:", start, end); // 👈 ADD THIS

//   setFormData(prev => ({
//     ...prev,
//     check_in: start,
//     check_out: end
//   }));
// };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

const handleDateChange = (dates) => {
  const [start, end] = dates;

  console.log("📅 Selected Dates:", start, end);

  setFormData(prev => ({
    ...prev,
    check_in: start,
    check_out: end
  }));
};
const handleChange = (e) => {
  const { name, value } = e.target;
  console.log(`✏️ Input Changed → ${name}:`, value);

  setFormData(prev => ({
    ...prev,
    [name]: value
  }));
};

const handleFinalBooking = async () => {
  setLoading(true);
  setErrorMsg("");

  console.log("🟢 Final Booking Started");

  const payload = {
    room_id: formData.room_id,
    check_in: formData.check_in.toISOString().split("T")[0],
    check_out: formData.check_out.toISOString().split("T")[0],
    rooms: Number(formData.rooms),
    adults: Number(formData.adults || 0),
    children: Number(formData.children || 0),
    full_name: formData.name,
    phone: formData.phone,
    email: formData.email,
    coupon: formData.coupon || null,
  };

  console.log("📤 Final Booking Payload:", payload);

  try {
    const res = await fetch(
      "https://hms.itscripto.com/api/booking/store",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const result = await res.json();
    console.log("📥 STORE RESPONSE:", result);

    if (!res.ok) {
      setErrorMsg(result.message || "Booking failed");
      return;
    }

    alert("✅ Booking Successful");
  } catch (err) {
    console.error("STORE ERROR:", err);
    setErrorMsg("Something went wrong");
  } finally {
    setLoading(false);
  }
};



if (!roomsDetail) {
  return (
    <div className="text-center py-20 text-xl font-bold">
      Loading room details...
    </div>
  );
}

  return (
    <>
    <section className="py-[130px]">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap -mx-4">
          {/* Room Details */}
          <div className="w-full lg:w-8/12 px-4">
            <div className="room-details">
         <div className="mb-4">
      {/* Main Image Wrapper */}
      <div className="relative group mx-7">
        {/* Main Image */}
        
        {images.length > 0 && (
    <a href={images[activeIndex]} target="_blank" rel="noopener noreferrer">
    <img
       src={images[activeIndex]}
      className="rounded w-full h-[500px] object-cover"
    />
  </a>
)}



        {/* Price Tag */}
        <div className="absolute top-2 right-2 bg-yellow-500 text-white px-3 py-1 rounded">
            ${roomsDetail?.price} / Night
        </div>

        {/* Left Arrow */}
        <button
          onClick={prevImage}
          className="absolute left-2 top-1/2 -translate-y-1/2 
                     bg-[#0F172B] text-white p-2  opacity-0 
                     group-hover:opacity-100 transition"
        >
          <FaChevronLeft />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextImage}
          className="absolute right-2 top-1/2 -translate-y-1/2 
                     bg-[#0F172B] text-white p-2  opacity-0 
                     group-hover:opacity-100 transition"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* Thumbnails */}
       {images.length > 0 && (
  <div className="flex gap-6 mt-4 mx-7 text-center justify-center overflow-x-auto">
    {images.map((img, index) => (
      <img
        key={index}
        src={img}
        onClick={() => setActiveIndex(index)}
        className={`w-24 h-16 rounded cursor-pointer border-2 object-cover
        ${activeIndex === index ? "border-yellow-500" : "border-transparent"}`}
      />
    ))}
  </div>
)}


        </div>
              {/* Room Info */}
        <h2 className="text-4xl pt-7 font-bold mb-2">
        {roomsDetail?.room_type}
        </h2>
             <ul className="flex space-x-7 pt-5 text-xl text-gray-600 mb-4">
        <li className="flex items-center gap-2">
        <FaBed className="text-[#FEA116]" /> {roomsDetail?.bedrooms} Beds
       </li>
       <li className="flex items-center gap-2">
       <FaBath className="text-[#FEA116]" /> {roomsDetail?.bathrooms} Baths
        </li>
      <li className="flex items-center gap-2">
     <FaUsers className="text-[#FEA116]" /> {roomsDetail?.adults} Adults
     </li>
     </ul>


              {/* Tabs */}
                <div>
                    <div className="flex pt-6 flex-wrap">
                      {/* LEFT TABS */}
                      <div className="w-1/4">
                        <ul className="flex flex-col space-y-4">
                          {/* Room Details */}
                          <li>
                            <button
                              onClick={() => setActiveTab("desc")}
                              className={`font-extrabold text-2xl text-left ${
                                activeTab === "desc" ? "text-[#FEA116]" : "text-[#343a40]"
                              }`}
                            >
                              Room Details
                              <span
                                className={`block  mt-1 ${
                                  activeTab === "desc"
                                    ? "h-[2px] bg-[#FEA116]"
                                    : "h-[1px] bg-[#6c757d]"
                                } w-48`}
                              ></span>
                            </button>
                          </li>
              
                          {/* Amenities */}
                   <li>
  <button
    onClick={() => setActiveTab("amm")}
    className={`font-extrabold text-2xl text-left ${
      activeTab === "amm" ? "text-[#FEA116]" : "text-[#343a40]"
    }`}
  >
    Amenities
    <span
      className={`block mt-1 ${
        activeTab === "amm"
          ? "h-[2px] bg-[#FEA116]"
          : "h-[1px] bg-[#6c757d]"
      } w-48`}
    ></span>
  </button>
</li>

              
                          {/* Reviews */}
                          <li>
                            <button
                              onClick={() => setActiveTab("reviews")}
                              className={`font-extrabold text-2xl text-left ${
                                activeTab === "reviews" ? "text-[#FEA116]" : "text-[#343a40]"
                              }`}
                            >
                              Reviews
                              <span
                                className={`block mt-1 ${
                                  activeTab === "reviews"
                                    ? "h-[2px] bg-[#FEA116]"
                                    : "h-[1px] bg-[#6c757d]"
                                } w-48`}
                              ></span>
                            </button>
                          </li>
                        </ul>
                      </div>
              
                      {/* RIGHT CONTENT */}
                      <div className="w-3/4">
                        {/* Room Details */}
                        {activeTab === "desc" && (
                          <div className="mb-4">
                            <h5 className="text-3xl font-bold mb-2 ml-4">
                              Room Details
                            </h5>
                            <p className="text-justify p-3 pt-5 text-xl -mt-4 leading-7 text-[#6c757d] mx-3">
                              {roomsDetail?.details ||
                                "Room details will appear here."}
                            </p>
                          </div>
                        )}
              
                        {/* Amenities */}
                        {activeTab === "amm" && (
                          <div className="mb-4">
                            <h5 className="text-xl font-semibold mb-2">Amenities</h5>
                            <div className="flex flex-wrap gap-2">
                              {roomsDetail?.amenities?.map((item, index) => (
                                <span
                                  key={index}
                                  className="bg-gray-200 px-3 py-1 rounded text-sm font-semibold"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
              
                        {/* Reviews */}
                        {/* {activeTab === "reviews" && (
                          <div className="mb-4">
                            <h5 className="text-xl font-semibold mb-2">Reviews</h5>
              
                            <div className="flex items-start mb-4">
                              <img
                                src={userImg}
                                alt="user"
                                className="w-12 h-12 rounded-full mr-3"
                              />
                              <div>
                                <h6 className="font-semibold">
                                  Juan Johnson{" "}
                                  <span className="text-gray-500 text-sm">
                                    22 Dec 2021
                                  </span>
                                </h6>
                                <p className="text-[#6c757d]">
                                  Great Service. Will book again
                                </p>
                                <div className="text-yellow-500">★★★★☆</div>
                              </div>
                            </div>
              
                            <p className="text-sm">
                              Please{" "}
                              <a href="/user/login" className="underline text-[#FEA116]">
                                Login
                              </a>{" "}
                              to give your review.
                            </p>
                          </div>
                        )} */}
                 {activeTab === "reviews" && <Reviews roomId={6} />}
                      </div>
                    </div>
                  </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className=" lg:w-4/12 bg-[#dce4eb]  mt-6 lg:mt-0 relative">
            <div className=" overflow-hidden ">
          {/* Full-width header */}
          <div className=" w-full">
        <h4 className="bg-[#FEA116] w-[100%] py-4  text-center text-white text-2xl font-bold sticky top-0 z-50">
        <span className="relative top-0 block">$200 / Night</span>
        </h4>
     </div>

         <div className="bg-yellow-100 mt-3  px-4 text-yellow-800 mx-7 py-4 rounded mb-4">
               You are now booking as a guest. if you want to log in before booking, then please 
               <span className="text-[#007bff]"> Click Here</span>
              </div>

            <form onSubmit={handleSubmit}>
            <div className="mb-3 mx-8">
            <DatePicker
           selectsRange
           startDate={formData.check_in}
           endDate={formData.check_out}
          onChange={handleDateChange}
          placeholderText="Check In / Check Out"
          customInput={<CustomInput />}
      />

            </div>

                <div className="mb-3  mx-8  relative">
                  <input type="text" placeholder="Number of Nights" readOnly value={nights}
                   className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold px-3 py-4" />
                  <FaMoon className="absolute right-3 top-2 text-[#FEA116]" />
                </div>
                <div className="text-[#007bff] text-[14px] mx-4 pl-4 my-3 ">Number of nights will be calculated based on <br /> checkin & checkout date</div>
                <div className="mb-3 mx-8  relative">
                  {/* <input   type="number" name="rooms" 
                   value={formData.rooms}
                     onChange={handleChange}
              className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold px-3 py-4" />
                  <FaHome className="absolute right-3 top-2 text-[#FEA116]" /> */}
                  <input
               type="number"
                name="rooms"
                 min="1"
               value={formData.rooms}
               onChange={handleChange}
                className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold px-3 py-4" />
                  <FaHome className="absolute right-3 top-2 text-[#FEA116]" /> 


                </div>
                <div className="text-[#007bff] text-[14px] pl-8 my-3 ">Number of Rooms</div>
                <div className="flex mx-8  gap-2 mb-3">
                  <div className="w-1/2 relative">
                    <input type="number"
                        name="adults"
                        placeholder="adults"
                       value={formData.adults}
                    onChange={handleChange}
                    className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold  px-3 py-4" />
                    <FaUsers className="absolute right-3 top-2 text-[#FEA116]" />
                  </div>
                  <div className="w-1/2 mx-8  relative">
                    <input type="text" 
                    name="children"
                    placeholder="Children" 
                      value={formData.children}
                      onChange={handleChange}
                     className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold px-3 py-4" />
                    <FaUsers className="absolute right-3 top-2 text-[#FEA116]" />
                  </div>
                </div>
                <div className="mb-3 mx-8  relative">
                  <input type="text"
                  name="name"
                   placeholder="Name"
                   value={formData.name} onChange={handleChange}  className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold px-3 py-4" />
                  <FaUser className="absolute right-3 top-2 text-[#FEA116]" />
                </div>
                <div className="mb-3 mx-8  relative">
                  <input type="text" name="phone" placeholder="Phone"
                  value={formData.phone} onChange={handleChange}  className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none font-bold  px-3 py-4" />
                  <FaPhone className="absolute right-3 top-2 text-[#FEA116]" />
                </div>
                <div className="mb-3  mx-8 relative">
                  <input type="email" name="email" placeholder="Email"
                  value={formData.email} onChange={handleChange} 
                   className="w-full border-none placeholder-[#6c757d] rouded-md  focus:outline-none  font-bold px-3 py-4" />
                  <FaEnvelope className="absolute right-3 top-2 text-[#FEA116]" />
                </div>
                  <div className="mb-3 flex  mx-8 relative">
                  <input type="text" name="coupon" placeholder="Enter Your Coupon"
                  value={formData.coupon} onChange={handleChange} 
                   className="w-full border focus:outline-none py-4 px-3 font-bold placeholder-[#6c757d] rounded-md " />
                  {/* <button type="button" className="bg-[#fd7e14] uppercase text-white  font-bold text-nowrap px-3 py-2">Apply  </button> */}
             <button
  type="submit"
  className="bg-[#fd7e14] uppercase text-white font-bold px-3 py-2"
>
  Apply
</button>


                </div>

                {/* <div className="flex flex-col space-y-2 pt-3 text-[#343a40] font-bold pl-8">
                    <div  className="flex justify-between">Total Rent Room<span className="mr-10">0$</span></div>
                    <div className="flex justify-between">Discount (-) <span className="mr-10">$0</span></div>
                     <div className="flex justify-between">SubTotal (-) <span className="mr-10">$0</span></div>
                     <div className="flex justify-between">Tax (+5.00%) <span className="mr-10">0$</span></div>
                     <div className="flex justify-between">Total <span className="mr-10">0$</span></div>
                     <div className="flex justify-between">Paying Amount <span className="mr-10">0$</span></div>
                     <div className="flex justify-between">Due <span className="mr-10">0$</span></div>
                </div> */}
                {preview && (
  <div className="flex flex-col space-y-2 pt-3 text-[#343a40] font-bold pl-8">
    <div className="flex justify-between">
      Total Rent Room
      <span className="mr-10">${preview.room_rent ?? 0}</span>
    </div>

    <div className="flex justify-between">
      Discount (-)
      <span className="mr-10">${preview.discount ?? 0}</span>
    </div>

    <div className="flex justify-between">
      SubTotal
      <span className="mr-10">${preview.subtotal ?? 0}</span>
    </div>

    <div className="flex justify-between">
      Tax (+5.00%)
      <span className="mr-10">${preview.tax ?? 0}</span>
    </div>

    <div className="flex justify-between">
      Total
      <span className="mr-10">${preview.total ?? 0}</span>
    </div>

    <div className="flex justify-between">
      Paying Amount
      <span className="mr-10">${preview.payable ?? preview.total ?? 0}</span>
    </div>

    <div className="flex justify-between">
      Due
      <span className="mr-10">${preview.due ?? 0}</span>
    </div>
 
  </div>
                   )}

                <div className="mb-3 flex  pt-9 mx-8 relative">
                <button 
                type="submit" className="w-full   bg-[#fd7e14] uppercase  font-bold text-white py-3  hover:bg-[#0F172B] flex items-center justify-center">
                  Book Now <FaLongArrowAltRight className="ml-2" />

                </button>
       {/* <button
  type="submit"
  className="w-full bg-[#fd7e14] uppercase font-bold text-white py-3"
>
  {preview ? "Confirm Booking" : "Book Now"}
  <FaLongArrowAltRight className="ml-2" />
</button> */}



                 </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* cards */}
   <section>
 <section className="py-16">
      <div className="container mx-auto px-4">

        {/* Slider */}
        {myData.length > 0 && (
          <Slider {...settings}>
            {repeatedRooms.map((room, index) => {
              const image =
                room.images?.length > 0
                  ? room.images[0].image
                  : "placeholder.jpg";

              return (
                <div key={index} className="px-4">
                  <Link
                    to={`/roomsDetailPage/${room.id}`}
                    className="block bg-white shadow-lg overflow-hidden relative hover:shadow-xl transition"
                  >
                    {/* Image */}
                    <img
                      src={`${BASE_URL}${image}`}
                      alt={room.room_type}
                      className="w-full h-64 object-cover"
                    />

                    {/* Price */}
                    <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded">
                      ${room.price} / Night
                    </div>

                    {/* Content */}
                    <div className="p-6 py-10">
                      <h4 className="text-2xl font-extrabold mb-2">
                        {room.room_type}
                      </h4>

                      <p className="text-gray-600 font-semibold mb-4">
                        {room.details?.slice(0, 120)}...
                      </p>

                      {/* Icons */}
                      <ul className="flex flex-wrap gap-6 text-gray-500 text-sm pt-3">
                        <li className="flex flex-col items-center">
                          <FaBed className="text-[#FEA116]" />
                          {room.bedrooms}
                          <span>Beds</span>
                        </li>

                        <li className="flex flex-col items-center">
                          <FaBath className="text-[#FEA116]" />
                          {room.bathrooms}
                          <span>Baths</span>
                        </li>

                        <li className="flex flex-col items-center">
                          <FaUser className="text-[#FEA116]" />
                          {room.adults}
                          <span>Adults</span>
                        </li>

                        {room.kids > 0 && (
                          <li className="flex flex-col items-center">
                            <FaChild className="text-[#FEA116]" />
                            {room.kids}
                            <span>Children</span>
                          </li>
                        )}
                      </ul>
                    </div>
                  </Link>
                </div>
              );
            })}
          </Slider>
        )}
      </div>
    </section>
  

   </section>

    </section>
 <style>
{`
  /* Inactive dots */
  .slick-dots li button:before {
    color: #FEA116;   /* dot color */
    opacity: 1;        /* fully visible */
    font-size: 16px;   /* bigger dot */
    font-weight: 700;  /* thicker dot */
    margin-top:16px;
  }

  /* Active dot */
  .slick-dots li.slick-active button:before {
    color:#FEA116 ;      /* active dot color */
    font-size: 20px;   /* bigger than inactive */
    font-weight: 900;  /* extra thick */
  }
`}
</style>



    </>
  );
}




































