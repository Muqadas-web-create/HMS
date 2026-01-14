// import React, { useEffect } from "react";
// import { FaRegCalendarAlt } from "react-icons/fa";
// import AOS from "aos";
// import "aos/dist/aos.css";

// function BookingSearchForm() {
//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });
//   }, []);

  

//   return (
//     <>
//       {/* booking-search-form-start */}
//       <section className="relative -mt-16 z-20 mb-28">
//         <div className="container mx-auto px-2 py-8">
//           <div
//             className="relative  bg-[#bed1e4] py-16 px-3 md:p-10 rounded-lg overflow-hidden"
//             data-aos="fade-up"
//           >
//             <form
//               action="https://php82.kreativdev.com/hotelia/demo/rooms"
//               method="GET"
//               className="grid grid-cols-1 md:grid-cols-12 gap-2 relative z-10"
//             >
//               {/* Check In/Out */}
//               <div className="md:col-span-3">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     placeholder="Check In / Out Date"
//                     id="date-range"
//                     name="dates"
//                     readOnly
//                     className="w-full text-black   focus:outline-none border-none rounded px-3 py-4 text-xl  "
//                   />
//                   <FaRegCalendarAlt className="absolute right-3 top-1/2 focus:outline-none -translate-y-1/2 text-gray-500 text-lg" />
//                 </div>
//               </div>

//               {/* Beds */}
//               <div className="md:col-span-2">
//                 <select
//                   name="beds"
//                   className="w-full border-none  focus:outline-none  px-3 py-4 text-xl"
//                 >
//                   <option className=" border-white focus:outline-none"selected disabled>
//                     Beds
//                   </option>
//                   {[1, 2, 3, 4, 5, 6].map((n) => (
//                     <option key={n} value={n}>
//                       {n}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Adults */}
//               <div className="md:col-span-2">
//                 <select
//                   name="adult"
//                   className="w-full border-none  focus:outline-none px-3 py-4 text-xl"
//                 >
//                   <option className="border-white focus:outline-none" selected disabled>
//                     Adults
//                   </option>
//                   {[1, 2, 3, 4].map((n) => (
//                     <option key={n} value={n}>
//                       {n}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Children */}
//               <div className="md:col-span-2">
//                 <select
//                   name="child"
//                   className="w-full border-none focus:outline-none px-3 py-4 text-xl"
//                 >
//                   <option className="border-white  focus:outline-none" selected disabled>
//                     Children
//                   </option>
//                   {[1, 2, 3].map((n) => (
//                     <option key={n} value={n}>
//                       {n}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Search Button */}
//               <div className="md:col-span-3">
//                 <button
//                   type="submit"
//                   className="w-full bg-[#fea116] border-none  focus:outline-none hover:bg-yellow-600 text-white py-4 px-4  text-xl flex items-center justify-center gap-2"
//                 >
//                   Search <i className="far fa-long-arrow-right"></i>
//                 </button>
//               </div>
//             </form>

//             {/* Decorative shapes (smaller & subtle) */}
//             <img
//               src="https://php82.kreativdev.com/hotelia/demo/assets/img/shape/01.png"
//               alt="shape"
//               className="absolute left-6 top-6 w-4 opacity-70 animate-pulse"
//             />
//             <img
//               src="https://php82.kreativdev.com/hotelia/demo/assets/img/shape/02.png"
//               alt="shape"
//               className="absolute bottom-6 right-6 w-5 opacity-70 animate-bounce"
//             />
//             <img
//               src="https://php82.kreativdev.com/hotelia/demo/assets/img/shape/03.png"
//               alt="shape"
//               className="absolute top-1/2 left-1/2 w-10 opacity-60 transform -translate-x-1/2 -translate-y-1/2 animate-spin-slow"
//             />
//           </div>
//         </div>
//       </section>
//       {/* booking-search-form-end */}
//     </>
//   );
// }

// export default BookingSearchForm;





// import React, { useState } from "react";
// import { FaRegCalendarAlt } from "react-icons/fa";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";

// function BookingSearchForm() {
//   const [loading, setLoading] = useState(false);
//   const [filteredRooms, setFilteredRooms] = useState([]);

//   // FILTER STATE (CORRECT FIELD NAMES)
//   const [filters, setFilters] = useState({
//     beds: "",
//     adults: "",
//     children: "",
//     check_in: "",
//     check_out: "",
//   });

//   // Calendar states
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [showCalendar, setShowCalendar] = useState(false);

//   // Handle select inputs
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFilters((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // SEARCH API CALL
//   const handleSearch = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const cleanFilters = Object.fromEntries(
//       Object.entries(filters).filter(([_, value]) => value !== "")
//     );

//     console.log("➡️ Sending to API:", cleanFilters);

//     try {
//       const res = await fetch("https://hms.itscripto.com/api/filter", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify(cleanFilters),
//       });

//       const data = await res.json();

//       console.log("⬅️ API Response:", data);
//       console.log("Status Code:", res.status);

//       if (res.ok) {
//         setFilteredRooms(data);
//       } else {
//         console.error(" API Error:", data);
//       }
//     } catch (error) {
//       console.error(" Network Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section className="relative -mt-16 z-20 mb-20">
//       <div className="container mx-auto px-2 py-8">
//         <div className="bg-[#bed1e4] p-10 rounded-lg">
//           <form
//             onSubmit={handleSearch}
//             className="grid grid-cols-1 md:grid-cols-12 gap-2"
//           >
//             {/* CHECK IN / CHECK OUT */}
//             <div className="md:col-span-3 relative">
//               <input
//                 type="text"
//                 readOnly
//                 onClick={() => setShowCalendar(!showCalendar)}
//                 value={
//                   startDate && endDate
//                     ? `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`
//                     : ""
//                 }
//                 placeholder="Check In / Check Out"
//                 className="w-full px-3 py-4 text-lg cursor-pointer border-none focus:outline-none"
//               />

//               <FaRegCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600" />

//               {showCalendar && (
//                 <div className="absolute top-full left-0 z-50 bg-white p-4 shadow-lg flex gap-4">
//                   {/* CHECK IN */}
//                   <DatePicker
//                     selected={startDate}
//                     onChange={(date) => {
//                       setStartDate(date);
//                       setEndDate(null);
//                       setFilters((prev) => ({
//                         ...prev,
//                         check_in: date.toISOString().split("T")[0],
//                         check_out: "",
//                       }));
//                     }}
//                     selectsStart
//                     startDate={startDate}
//                     endDate={endDate}
//                     inline
//                   />

//                   {/* CHECK OUT */}
//                   <DatePicker
//                     selected={endDate}
//                     onChange={(date) => {
//                       setEndDate(date);
//                       setFilters((prev) => ({
//                         ...prev,
//                         check_out: date.toISOString().split("T")[0],
//                       }));
//                       setShowCalendar(false);
//                     }}
//                     selectsEnd
//                     startDate={startDate}
//                     endDate={endDate}
//                     minDate={startDate}
//                     inline
//                   />
//                 </div>
//               )}
//             </div>

//             {/* BEDS */}
//             <div className="md:col-span-2">
//               <select
//                 name="beds"
//                 onChange={handleChange}
//                 className="w-full px-3 py-4"
//               >
//                 <option value="">Beds</option>
//                 {[1, 2, 3, 4, 5].map((n) => (
//                   <option key={n} value={n}>
//                     {n}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* ADULTS */}
//             <div className="md:col-span-2">
//               <select
//                 name="adults"
//                 onChange={handleChange}
//                 className="w-full px-3 py-4"
//               >
//                 <option value="">Adults</option>
//                 {[1, 2, 3, 4].map((n) => (
//                   <option key={n} value={n}>
//                     {n}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* CHILDREN */}
//             <div className="md:col-span-2">
//               <select
//                 name="children"
//                 onChange={handleChange}
//                 className="w-full px-3 py-4"
//               >
//                 <option value="">Children</option>
//                 {[1, 2, 3].map((n) => (
//                   <option key={n} value={n}>
//                     {n}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* SEARCH BUTTON */}
//             <div className="md:col-span-3">
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-[#fea116] text-white py-4"
//               >
//                 {loading ? "Searching..." : "Search"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default BookingSearchForm;
import React, { useState } from "react";
import { FaRegCalendarAlt } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function BookingSearchForm() {
  const [loading, setLoading] = useState(false);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [message, setMessage] = useState(""); // ✅ Success message

  // FILTER STATE
  const [filters, setFilters] = useState({
    beds: "",
    adults: "",
    children: "",
    check_in: "",
    check_out: "",
  });

  // Calendar states
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);

  // Handle select inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SEARCH API CALL
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(""); // Reset message

    // Remove empty fields
    const cleanFilters = Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => value !== "")
    );

    console.log(" cleanfilters API:", cleanFilters);

    try {
      const res = await fetch("https://hms.itscripto.com/api/filter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(cleanFilters),
      });

      const data = await res.json();

      console.log("Status Code:", res.status);

      if (res.ok) {
        setFilteredRooms(data);

        // ✅ Reset all fields after successful search
        setFilters({
          beds: "",
          adults: "",
          children: "",
          check_in: "",
          check_out: "",
        });
        setStartDate(null);
        setEndDate(null);

        setMessage("Search completed successfully!");
      } else {
        console.error(" API Error:", data);
        setMessage("Error: Could not fetch rooms");
      }
    } catch (error) {
      console.error(" Network Error:", error);
      setMessage("Network Error: Please try again");
    } finally {
      setLoading(false);
      setShowCalendar(false);
    }
  };

  return (
    <section className="relative -mt-16 z-20 mb-20">
      <div className="container mx-auto px-2 py-8">
        <div className="bg-[#bed1e4] p-10 rounded-lg">
          {message && (
            <div className="mb-4 text-green-700 font-medium">{message}</div>
          )}
          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 md:grid-cols-12 gap-2"
          >
            {/* CHECK IN / CHECK OUT */}
            <div className="md:col-span-3 relative">
              <input
                type="text"
                readOnly
                onClick={() => setShowCalendar(!showCalendar)}
                value={
                  startDate && endDate
                    ? `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`
                    : ""
                }
                placeholder="Check In / Check Out"
                className="w-full px-3 py-4 text-lg cursor-pointer border-none focus:outline-none"
              />
              <FaRegCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600" />

              {showCalendar && (
                <div className="absolute top-full left-0 z-50 bg-white p-4 shadow-lg flex gap-4">
                  {/* CHECK IN */}
                  <DatePicker
                    selected={startDate}
                    onChange={(date) => {
                      setStartDate(date);
                      setEndDate(null);
                      setFilters((prev) => ({
                        ...prev,
                        check_in: date.toISOString().split("T")[0],
                        check_out: "",
                      }));
                    }}
                    selectsStart
                    startDate={startDate}
                    endDate={endDate}
                    inline
                  />

                  {/* CHECK OUT */}
                  <DatePicker
                    selected={endDate}
                    onChange={(date) => {
                      setEndDate(date);
                      setFilters((prev) => ({
                        ...prev,
                        check_out: date.toISOString().split("T")[0],
                      }));
                      setShowCalendar(false);
                    }}
                    selectsEnd
                    startDate={startDate}
                    endDate={endDate}
                    minDate={startDate}
                    inline
                  />
                </div>
              )}
            </div>

            {/* BEDS */}
            <div className="md:col-span-2">
              <select
                name="beds"
                value={filters.beds}
                onChange={handleChange}
                className="w-full border-none focus:outline-none px-3 py-4"
              >
                <option value="">Beds</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            {/* ADULTS */}
            <div className="md:col-span-2">
              <select
                name="adults"
                value={filters.adults}
                onChange={handleChange}
                className="w-full px-3 py-4"
              >
                <option value="">Adults</option>
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            {/* CHILDREN */}
            <div className="md:col-span-2">
              <select
                name="children"
                value={filters.children}
                onChange={handleChange}
                className="w-full border-none focus:outline-none px-3 py-4"
              >
                <option value="">Children</option>
                {[1, 2, 3].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            {/* SEARCH BUTTON */}
            <div className="md:col-span-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#fea116] text-white py-4"
              >
                {loading ? "Searching..." : "Search"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default BookingSearchForm;
