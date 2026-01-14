
// import {
//   FaBed,
//   FaBath,
//   FaUsers,
//   FaCalendarAlt,
//   FaLongArrowAltRight
// } from "react-icons/fa";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
// import { useState, useEffect, forwardRef } from "react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { useParams } from "react-router-dom";
// import { Link } from "react-router-dom";
// // Images
// import deluxeQueenImg from "../../img/rooms/1623650538.jpg";
// import superiorFamilyImg from "../../img/rooms/1623650701.jpg";
// import couplesDeluxeImg from "../../img/rooms/1623648535.jpg";

// export default function RoomDetailCards() {
//   const { id } = useParams(); 
//   const BASE_URL = "https://hms.itscripto.com/uploads/rooms/";

//   const [roomsDetail, setRoomsDetail] = useState(null);
//   const [images, setImages] = useState([]);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [activeTab, setActiveTab] = useState("desc");

//   const [loading, setLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [preview, setPreview] = useState(null);

//   const [formData, setFormData] = useState({
//     room_id: null,
//     check_in: null,
//     check_out: null,
//     rooms: 1,
//     adults: "",
//     children: "",
//     name: "",
//     phone: "",
//     email: "",
//     coupon: ""
//   });

//   // ================= FETCH ROOM =================
//   useEffect(() => {
//     if (!id) return;

//     fetch(`https://hms.itscripto.com/api/rooms/`)
//       .then(res => res.json())
//       .then(result => {
//         const room = result.data;
//         setRoomsDetail(room);

//         setFormData(prev => ({
//           ...prev,
//           room_id: room.id
//         }));

//         if (room.images?.length) {
//           setImages(room.images.map(img => BASE_URL + img.image));
//         }
//       })
//       .catch(err => console.log(err));
//   }, [id]);

//   // ================= HANDLERS =================
//   const handleSubmit = async e => {
//     e.preventDefault();
//     setLoading(true);
//     setErrorMsg("");

//     try {
//       const res = await fetch("https://hms.itscripto.com/api/booking/preview", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           ...formData,
//           check_in: formData.check_in?.toISOString().split("T")[0],
//           check_out: formData.check_out?.toISOString().split("T")[0],
//         })
//       });

//       const result = await res.json();
//       if (res.ok) setPreview(result.data);
//       else setErrorMsg(result.message);

//     } catch {
//       setErrorMsg("Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const prevImage = () =>
//     setActiveIndex(i => (i === 0 ? images.length - 1 : i - 1));
//   const nextImage = () =>
//     setActiveIndex(i => (i === images.length - 1 ? 0 : i + 1));

//   const handleDateChange = (dates) => {
//     const [start, end] = dates;
//     setFormData(prev => ({
//       ...prev,
//       check_in: start,
//       check_out: end
//     }));
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const CustomInput = forwardRef(({ value, onClick }, ref) => (
//     <div className="relative">
//       <input
//         readOnly
//         ref={ref}
//         value={value || ""}
//         onClick={onClick}
//         placeholder="Check in - Check out"
//         className="w-full px-3 py-4 font-bold"
//       />
//       <FaCalendarAlt
//         onClick={onClick}
//         className="absolute right-3 top-4 text-[#FEA116]"
//       />
//     </div>
//   ));

//   if (!roomsDetail) {
//     return (
//       <div className="py-20 text-center text-gray-500">
//         Loading room details...
//       </div>
//     );
//   }
// const rooms = [];
//   // const rooms = [
//   //   { id: 1, name: "Deluxe Queen", price: 100, beds: 5, baths: 3, adults: 2, img: deluxeQueenImg },
//   //   { id: 2, name: "Superior Family", price: 70, beds: 4, baths: 2, adults: 2, children: 2, img: superiorFamilyImg },
//   //   { id: 3, name: "Couple Deluxe", price: 20, beds: 2, baths: 2, adults: 1, children: 2, img: couplesDeluxeImg }
//   // ];

//   return (
//     <section className="py-[130px]">
//       <div className="container mx-auto px-4 flex flex-wrap">
//         {/* LEFT */}
//         <div className="lg:w-8/12 px-4">
//           <div className="relative">
//             {images.length > 0 && (
//               <img src={images[activeIndex]} className="h-[500px] w-full object-cover" alt="" />
//             )}
//             <button onClick={prevImage} className="absolute left-2 top-1/2 bg-black text-white p-2">
//               <FaChevronLeft />
//             </button>
//             <button onClick={nextImage} className="absolute right-2 top-1/2 bg-black text-white p-2">
//               <FaChevronRight />
//             </button>
//           </div>

//           <h2 className="text-3xl font-bold mt-4">{roomsDetail.room_type}</h2>
//           <ul className="flex gap-6 mt-3 text-gray-600">
//             <li><FaBed /> {roomsDetail.bedrooms} Beds</li>
//             <li><FaBath /> {roomsDetail.bathrooms} Baths</li>
//             <li><FaUsers /> {roomsDetail.adults} Adults</li>
//           </ul>

//           {/* Tabs */}
//           <div className="mt-6">
//             <button onClick={() => setActiveTab("desc")} className="mr-6 font-bold">Details</button>
//             <button onClick={() => setActiveTab("amm")} className="font-bold">Amenities</button>

//             {activeTab === "desc" && <p className="mt-4 text-gray-600">{roomsDetail.details}</p>}
//             {activeTab === "amm" && (
//               <div className="mt-4 flex gap-2 flex-wrap">
//                 {roomsDetail.amenities?.map((a, i) => (
//                   <span key={i} className="bg-gray-200 px-3 py-1 rounded">{a}</span>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* SIDEBAR */}
//         <div className="lg:w-4/12 px-4 mt-8 lg:mt-0">
//           <h4 className="bg-[#FEA116] text-white text-center py-4 text-2xl font-bold">
//             ${roomsDetail.price} / Night
//           </h4>

//           <form onSubmit={handleSubmit} className="bg-[#dce4eb] p-6 space-y-3">
//             <DatePicker
//               selectsRange
//               startDate={formData.check_in}
//               endDate={formData.check_out}
//               onChange={handleDateChange}
//               customInput={<CustomInput />}
//             />

//             <input name="rooms" value={formData.rooms} onChange={handleChange} placeholder="Rooms" className="w-full px-3 py-4" />
//             <input name="adults" value={formData.adults} onChange={handleChange} placeholder="Adults" className="w-full px-3 py-4" />
//             <input name="children" value={formData.children} onChange={handleChange} placeholder="Children" className="w-full px-3 py-4" />
//             <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="w-full px-3 py-4" />
//             <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" className="w-full px-3 py-4" />
//             <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="w-full px-3 py-4" />

//             {preview && <div className="bg-white p-4 font-bold"><p>Total: ${preview.total}</p></div>}
//             {errorMsg && <p className="text-red-600">{errorMsg}</p>}

//             <button className="bg-[#fd7e14] text-white w-full py-3 font-bold">
//               {loading ? "Processing..." : "Book Now"}
//               <FaLongArrowAltRight className="inline ml-2" />
//             </button>
//           </form>
//         </div>
//       </div>

//       {/* CARDS */}
//       <div className="container mx-auto mt-20 grid lg:grid-cols-3 gap-6 px-4">
//         {rooms.map(r => (
//           <div key={r.id} className="shadow-lg">
//             <img src={r.img} className="h-64 w-full object-cover" />
//             <div className="p-6">
//               <h4 className="font-bold text-xl">{r.name}</h4>
//               <p>${r.price} / Night</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }













// import React, { useState, useEffect, forwardRef } from "react";

// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";

// import {
//   FaCalendarAlt,
//   FaMoon,
//   FaHome,
//   FaUsers,
//   FaUser,
//   FaPhone,
//   FaEnvelope,
//   FaLongArrowAltRight
// } from "react-icons/fa";

// const CustomInput = forwardRef(({ value, onClick, placeholder }, ref) => (
//   <div className="relative">
//     <input
//       type="text"
//       readOnly
//       value={value || ""}
//       onClick={onClick}
//       ref={ref}
//       placeholder={placeholder}
//       className="w-full border-none placeholder-[#6c757d] focus:outline-none font-bold px-3 py-4"
//     />
//     <FaCalendarAlt
//       className="absolute right-3 top-3 text-[#FEA116] cursor-pointer"
//       onClick={onClick}
//     />
//   </div>
// ));

// export default function RoomBookingSidebar({ roomId, price }) {
//   const [formData, setFormData] = useState({
//     room_id: roomId,
//     check_in: null,
//     check_out: null,
//     rooms: 1,
//     adults: "",
//     children: "",
//     name: "",
//     phone: "",
//     email: "",
//     coupon: ""
//   });

//   const [preview, setPreview] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

//   const handleDateChange = ([start, end]) => {
//     setFormData(prev => ({
//       ...prev,
//       check_in: start,
//       check_out: end
//     }));
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const nights =
//     formData.check_in && formData.check_out
//       ? Math.max(
//           0,
//           (formData.check_out - formData.check_in) /
//             (1000 * 60 * 60 * 24)
//         )
//       : 0;

//   // PREVIEW
//   const handlePreview = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setErrorMsg("");

//     const payload = {
//       room_id: formData.room_id,
//       check_in: formData.check_in?.toISOString().split("T")[0],
//       check_out: formData.check_out?.toISOString().split("T")[0],
//       rooms: Number(formData.rooms),
//       adults: Number(formData.adults || 0),
//       children: Number(formData.children || 0),
//       coupon: formData.coupon || null
//     };

//     try {
//       const res = await fetch(
//         "https://hms.itscripto.com/api/booking/preview",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload)
//         }
//       );
//       const result = await res.json();
//       if (!res.ok) throw result;
//       setPreview(result.data);
//     } catch (err) {
//       setErrorMsg(err.message || "Preview failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // FINAL BOOKING
//   const handleFinalBooking = async () => {
//     setLoading(true);
//     setErrorMsg("");

//     const payload = {
//       ...formData,
//       check_in: formData.check_in.toISOString().split("T")[0],
//       check_out: formData.check_out.toISOString().split("T")[0],
//       rooms: Number(formData.rooms),
//       adults: Number(formData.adults || 0),
//       children: Number(formData.children || 0)
//     };

//     try {
//       const res = await fetch(
//         "https://hms.itscripto.com/api/booking/store",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload)
//         }
//       );
//       const result = await res.json();
//       if (!res.ok) throw result;
//       alert("✅ Booking Successful");
//     } catch (err) {
//       setErrorMsg(err.message || "Booking failed");
//     } finally {
//       setLoading(false);
//     }
//   };
// useEffect(() => {
//   if (roomId) {
//     setFormData(prev => ({
//       ...prev,
//       room_id: roomId
//     }));
//   }
// }, [roomId]);
// useEffect(() => {
//   console.log("SIDEBAR ROOM ID:", formData.room_id);
// }, [formData.room_id]);

//   return (
//     <div className="lg:w-4/12 bg-[#dce4eb] mt-6 lg:mt-0 relative">
//       <div className="overflow-hidden">

//         {/* HEADER */}
//         <h4 className="bg-[#FEA116] py-4 text-center text-white text-2xl font-bold sticky top-0 z-50">
//           ${price} / Night
//         </h4>

//         {/* GUEST MESSAGE */}
//         <div className="bg-yellow-100 mt-3 px-4 text-yellow-800 mx-7 py-4 rounded mb-4">
//           You are now booking as a guest. If you want to log in before booking,
//           please <span className="text-[#007bff] cursor-pointer">Click Here</span>
//         </div>

//         <form onSubmit={handlePreview}>
//           {/* DATES */}
//           <div className="mb-3 mx-8">
//             <DatePicker
//               selectsRange
//               startDate={formData.check_in}
//               endDate={formData.check_out}
//               onChange={handleDateChange}
//               customInput={<CustomInput placeholder="Check In / Check Out" />}
//             />
//           </div>

//           {/* NIGHTS */}
//           <div className="mb-3 mx-8 relative">
//             <input readOnly value={nights} placeholder="Number of Nights"
//               className="w-full border-none font-bold px-3 py-4" />
//             <FaMoon className="absolute right-3 top-2 text-[#FEA116]" />
//           </div>

//           {/* ROOMS */}
//           <div className="mb-3 mx-8 relative">
//             <input type="number" min="1" name="rooms"
//               value={formData.rooms} onChange={handleChange}
//               className="w-full border-none font-bold px-3 py-4" />
//             <FaHome className="absolute right-3 top-2 text-[#FEA116]" />
//           </div>

//           {/* ADULTS / CHILDREN */}
//           <div className="flex mx-8 gap-2 mb-3">
//             <input name="adults" value={formData.adults} onChange={handleChange}
//               className="w-1/2 border-none font-bold px-3 py-4" placeholder="Adults" />
//             <input name="children" value={formData.children} onChange={handleChange}
//               className="w-1/2 border-none font-bold px-3 py-4" placeholder="Children" />
//           </div>

//           {/* USER INFO */}
//           {["name","phone","email","coupon"].map(field => (
//             <div key={field} className="mb-3 mx-8">
//               <input
//                 name={field}
//                 value={formData[field]}
//                 onChange={handleChange}
//                 placeholder={field.toUpperCase()}
//                 className="w-full border-none font-bold px-3 py-4"
//               />
//             </div>
//           ))}

//           {/* APPLY */}
//           <button className="w-full bg-[#fd7e14] text-white py-3 font-bold">
//             Apply
//           </button>
//         </form>

//         {/* PREVIEW */}
//         {preview && (
//           <div className="px-8 pt-4 font-bold">
//             <div className="flex justify-between">Total <span>${preview.total}</span></div>
//             <button
//               onClick={handleFinalBooking}
//               className="w-full bg-[#0F172B] text-white py-3 mt-3"
//             >
//               Confirm Booking <FaLongArrowAltRight className="inline ml-2" />
//             </button>
//           </div>
//         )}

//         {errorMsg && (
//           <p className="text-red-600 text-center mt-3">{errorMsg}</p>
//         )}
//       </div>
//     </div>
//   );
// }
























// import React, { useState, useEffect, forwardRef } from "react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { FaCalendarAlt, FaMoon, FaHome } from "react-icons/fa";

// // === BASE URL ===
// const BASE_URL = "https://hms.itscripto.com/api";

// // Custom Date Input
// const CustomInput = forwardRef(({ value, onClick, placeholder }, ref) => (
//   <div className="relative">
//     <input
//       type="text"
//       readOnly
//       value={value || ""}
//       onClick={onClick}
//       ref={ref}
//       placeholder={placeholder}
//       className="w-full border-none placeholder-[#6c757d] focus:outline-none font-bold px-3 py-4"
//     />
//     <FaCalendarAlt
//       className="absolute right-3 top-3 text-[#FEA116] cursor-pointer"
//       onClick={onClick}
//     />
//   </div>
// ));

// export default function RoomBookingSidebar({ roomId, price }) {
//   const [formData, setFormData] = useState({
//     room_id: roomId,
//     check_in: null,
//     check_out: null,
//     rooms: 1,
//     adults: "",
//     children: "",
//     name: "",
//     phone: "",
//     email: "",
//     coupon: ""
//   });

//   const [preview, setPreview] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

//   useEffect(() => {
//     if (roomId) setFormData(prev => ({ ...prev, room_id: roomId }));
//   }, [roomId]);

//   const handleChange = e => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleDateChange = ([start, end]) => {
//     setFormData(prev => ({ ...prev, check_in: start, check_out: end }));
//   };

//   const nights =
//     formData.check_in && formData.check_out
//       ? Math.max(0, (formData.check_out - formData.check_in) / (1000 * 60 * 60 * 24))
//       : 0;

//   // ================= PREVIEW =================
//   const handlePreview = async () => {
//     setLoading(true);
//     setErrorMsg("");
//     setPreview(null);

//     if (!formData.check_in || !formData.check_out) {
//       setErrorMsg("Please select check-in and check-out dates.");
//       setLoading(false);
//       return;
//     }

//     const payload = {
//       room_id: formData.room_id,
//       check_in: formData.check_in.toISOString().split("T")[0],
//       check_out: formData.check_out.toISOString().split("T")[0],
//       rooms: Number(formData.rooms),
//       adults: Number(formData.adults || 0),
//       children: Number(formData.children || 0),
//       coupon: formData.coupon || null
//     };

//     console.log("Preview Payload:", payload);

//     try {
//       const res = await fetch(`${BASE_URL}/booking/preview`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload)
//       });
//       const result = await res.json();

//       if (!res.ok || !result.data) {
//         setErrorMsg(result.message || "Preview failed");
//         setPreview(null);
//         return;
//       }

//       setPreview(result.data); // show preview section
//     } catch (err) {
//       setErrorMsg(err.message || "Preview failed");
//       setPreview(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ================= FINAL BOOKING =================
//   const handleFinalBooking = async () => {
//     if (!formData.check_in || !formData.check_out) {
//       setErrorMsg("Please select check-in and check-out dates.");
//       return;
//     }

//     setLoading(true);
//     setErrorMsg("");

//     const payload = {
//       ...formData,
//       check_in: formData.check_in.toISOString().split("T")[0],
//       check_out: formData.check_out.toISOString().split("T")[0],
//       rooms: Number(formData.rooms),
//       adults: Number(formData.adults || 0),
//       children: Number(formData.children || 0)
//     };

//     console.log("Final Booking Payload:", payload);

//     try {
//       const res = await fetch(`${BASE_URL}/booking/store`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload)
//       });
//       const result = await res.json();

//       if (!res.ok) throw result;

//       alert("✅ Booking Successful");
//       setPreview(null); // reset preview after booking
//     } catch (err) {
//       setErrorMsg(err.message || "Booking failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="lg:w-4/12 bg-[#dce4eb] mt-6 lg:mt-0">
//       <h4 className="bg-[#FEA116] py-4 text-center text-white text-2xl font-bold">
//         ${price} / Night
//       </h4>

//       {/* DATE PICKER */}
//       <div className="mx-8 mt-4">
//         <DatePicker
//           selectsRange
//           startDate={formData.check_in}
//           endDate={formData.check_out}
//           onChange={handleDateChange}
//           customInput={<CustomInput placeholder="Check In / Check Out" />}
//         />
//       </div>

//       {/* NIGHTS */}
//       <div className="mx-8 mt-3 relative">
//         <input
//           readOnly
//           value={nights}
//           placeholder="Nights"
//           className="w-full border-none font-bold px-3 py-4"
//         />
//         <FaMoon className="absolute right-3 top-3 text-[#FEA116]" />
//       </div>

//       {/* ROOMS */}
//       <div className="mx-8 mt-3 relative">
//         <input
//           type="number"
//           min="1"
//           name="rooms"
//           value={formData.rooms}
//           onChange={handleChange}
//           className="w-full border-none font-bold px-3 py-4"
//         />
//         <FaHome className="absolute right-3 top-3 text-[#FEA116]" />
//       </div>

//       {/* ADULTS & CHILDREN */}
//       <div className="flex mx-8 gap-2 mt-3">
//         <input
//           name="adults"
//           value={formData.adults}
//           onChange={handleChange}
//           placeholder="Adults"
//           className="w-1/2 border-none font-bold px-3 py-4"
//         />
//         <input
//           name="children"
//           value={formData.children}
//           onChange={handleChange}
//           placeholder="Children"
//           className="w-1/2 border-none font-bold px-3 py-4"
//         />
//       </div>

//       {/* OTHER INFO */}
//       {["name", "phone", "email", "coupon"].map(field => (
//         <div key={field} className="mx-8 mt-3">
//           <input
//             name={field}
//             value={formData[field]}
//             onChange={handleChange}
//             placeholder={field.toUpperCase()}
//             className="w-full border-none font-bold px-3 py-4"
//           />
//         </div>
//       ))}

//       {/* APPLY BUTTON */}
//       <button
//         onClick={handlePreview}
//         disabled={loading}
//         className="w-full bg-[#fd7e14] text-white py-3 mt-4 font-bold"
//       >
//         {loading ? "Processing..." : "Apply"}
//       </button>

//       {/* PREVIEW SECTION */}
//       {preview && Object.keys(preview).length > 0 && (
//         <div className="px-8 pt-4 font-bold space-y-2">
//           <div className="flex justify-between">
//             Room Rent <span>${preview.room_rent ?? 0}</span>
//           </div>
//           <div className="flex justify-between">
//             Discount <span>${preview.discount ?? 0}</span>
//           </div>
//           <div className="flex justify-between">
//             Sub Total <span>${preview.subtotal ?? 0}</span>
//           </div>
//           <div className="flex justify-between">
//             Tax <span>${preview.tax ?? 0}</span>
//           </div>
//           <div className="flex justify-between text-lg border-t pt-2">
//             Total <span>${preview.total ?? 0}</span>
//           </div>

//           {/* BOOKING BUTTON */}
//           <button
//             onClick={handleFinalBooking}
//             disabled={loading}
//             className="w-full bg-[#0F172B] text-white py-3 mt-3"
//           >
//            booking now
//           </button>
//         </div>
//       )}

//       {errorMsg && <p className="text-red-600 text-center mt-3">{errorMsg}</p>}
//     </div>
//   );
// }
