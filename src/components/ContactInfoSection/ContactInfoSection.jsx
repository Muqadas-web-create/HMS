// import { FaMapMarkerAlt, FaEnvelopeOpen, FaPhone } from "react-icons/fa";

// const ContactInfoSection = () => {
//   return (
//     <section className="pt-32 pb-12">
//       <div className="container mx-auto px-4">
//         <div className="flex flex-wrap -mx-4 justify-center">
//           {/* Address */}
//           <div className="w-full md:w-1/2 lg:w-1/3  px-4 mb-8">
//             <div className="bg-white  border border-gray-300 p-6 ">
//              <div className="w-14 h-14 bg-[#FEA116] text-white -mt-6 -ml-6 flex items-center justify-center text-3xl">
//            <FaMapMarkerAlt />
//              </div>

//               <h4 className="text-3xl font-bold mb-2 pl-16 pb-2">Address</h4>
//               <p className="text-gray-600 pl-16">Dhaka, Bangladesh</p>
//             </div>
//           </div>

//           {/* Email */}
//           <div className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8">
//             <div className="bg-white  border border-gray-300   p-6 ">
//            <div className="w-14 h-14 bg-[#FEA116] text-white -mt-6 -ml-6 flex items-center justify-center text-3xl">    
//               <FaEnvelopeOpen />
//               </div>
//               <h4 className="text-3xl font-bold mb-2 pl-16 pb-2">Email</h4>
//               <p className="text-gray-600 pl-16">contact@hotelia.com</p>
//             </div>
//           </div>

//           {/* Phone */}
//           <div className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8">
//             <div className="bg-white  border border-gray-300   p-6 ">
//             <div className="w-14 h-14 bg-[#FEA116] text-white -mt-6 -ml-6 flex items-center justify-center text-3xl">   
//              <FaPhone />
//               </div>
//               <h4 className="text-3xl font-bold mb-2 pl-16 pb-2">Phone</h4>
//               <p className="text-gray-600 pl-16">0123456789</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContactInfoSection;
import { FaMapMarkerAlt, FaEnvelopeOpen, FaPhone } from "react-icons/fa";
import React, { useState, useEffect } from "react";

const ContactInfoSection = () => {
  const[contactData,setContactData]=useState("");
  useEffect(() => {
      fetch("https://hms.itscripto.com/api/contact")
        .then((res) => res.json())
        .then((result) => {
         setContactData(result.data); 
          console.log("contact Info:", result);
        })
        .catch((err) => console.log("API ERROR:", err));
    }, []);
  return (
    <section className="pt-32 pb-12">
   {contactData && (
  <div className="container mx-auto px-4">
    <div className="flex flex-wrap -mx-4 justify-center">

      {/* Address */}
      <div className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8">
        <div className="bg-white border border-gray-300 p-6">
          <div className="w-14 h-14 bg-[#FEA116] text-white -mt-6 -ml-6 flex items-center justify-center text-3xl">
            <FaMapMarkerAlt />
          </div>
          <h4 className="text-3xl font-bold mb-2 pl-16 pb-2">Address</h4>
          <p className="text-gray-600 pl-16">{contactData.address}</p>
        </div>
      </div>

      {/* Email */}
      <div className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8">
        <div className="bg-white border border-gray-300 p-6">
          <div className="w-14 h-14 bg-[#FEA116] text-white -mt-6 -ml-6 flex items-center justify-center text-3xl">
            <FaEnvelopeOpen />
          </div>
          <h4 className="text-3xl font-bold mb-2 pl-16 pb-2">Email</h4>
          <p className="text-gray-600 pl-16">{contactData.email}</p>
        </div>
      </div>

      {/* Phone */}
      <div className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8">
        <div className="bg-white border border-gray-300 p-6">
          <div className="w-14 h-14 bg-[#FEA116] text-white -mt-6 -ml-6 flex items-center justify-center text-3xl">
            <FaPhone />
          </div>
          <h4 className="text-3xl font-bold mb-2 pl-16 pb-2">Phone</h4>
          <p className="text-gray-600 pl-16">{contactData.phone}</p>
        </div>
      </div>

    </div>
  </div>
)}
    </section>
  );
};

export default ContactInfoSection;
