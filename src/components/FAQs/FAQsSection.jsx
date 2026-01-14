import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

// ⭐ IMAGES IMPORT
import faqImage from "../../img/faq_section/1623653751.jpg";
import shapeOne from "../../img/shape/11.png";
import shapeTwo from "../../img/shape/12.png";

export default function FAQSection() {
  const faqs = [
    {
      id: 8,
      q: "Do you offer handicapped rooms?",
      a: "Yes, some Dorint Hotels have handicapped rooms with appropriate accessible equipment. You can see under “Hotel rooms & suites”, if your requested hotel offer these rooms.",
    },
    {
      id: 9,
      q: "Is parking available at the hotel?",
      a: "All Dorint Hotels have sufficient parking spaces. Most hotel also have a garage (partly with costs). Sometimes, there are also free parking spaces near the hotel.",
    },
    {
      id: 10,
      q: "Can I reserve a parking lot?",
      a: "In some hotels you can book a parking lot directly during online booking. You need to choose a service for each day.",
    },
    {
      id: 11,
      q: "What are the reception opening hours?",
      a: "The reception is open 24 hours and our colleagues will be at your service day and night.",
    },
    {
      id: 12,
      q: "Can I also book breakfast online? What does it cost?",
      a: "In many Dorint Hotels & Resorts buffet breakfast is already included. Otherwise it can be booked online.",
    },
  ];

  const [open, setOpen] = useState(8);

  return (
    <section className="py-[130px] wcu-section">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          
          {/* LEFT SIDE */}
          <div>
            <div className="section-title mb-6">
              <span className="text-[#FEA116] font-extrabold text-xl block">
                Frequently Asked Questions
              </span>

              <h1 className="text-5xl font-bold  mt-2 text-[#0F172B] leading-tight">
                Since 1990 We Provide Professional Service
              </h1>
            </div>

            {/* ACCORDION */}
            <div className="space-y-4 ">
             
              {faqs.map((item) => (
          <div key={item.id} className="border rounded-lg shadow">
         <button
         onClick={() => setOpen(open === item.id ? null : item.id)}
        className={`w-full flex justify-between items-center px-5 py-4 text-left font-extrabold transition text-xl
         ${item.id === 8 
          ? "bg-[#FEA116] text-white"       
          : "bg-white text-[#0F172B] hover:bg-[#FEA116] hover:text-white" 
        }
        `}
      >
        {item.q}
        <span>
        {open === item.id ? <FiEye className="text-xl" /> : <FiEyeOff className="text-xl" />}
        </span>
       </button>

        {open === item.id && (
       <div className="px-5 py-4 text-gray-600 border-t bg-white">
        {item.a}
      </div>
    )}
  </div>
))}
            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="relative text-right">
            <img
              src={faqImage}
              className=" w-full"
              alt="FAQ"
            />

            {/* SHAPES */}
            <div className="absolute top-0 right-0">
              <img src={shapeOne} className="w-20" alt="shape" />
            </div>

            <div className="absolute bottom-5 right-10">
              <img src={shapeTwo} className="w-24" alt="shape" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
