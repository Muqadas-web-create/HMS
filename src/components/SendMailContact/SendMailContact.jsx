// import { FaUserAlt, FaEnvelope, FaPencilAlt, FaLongArrowAltRight } from "react-icons/fa";

// const SendMailContact = () => {
//   return (
//     <section className="py-[130px] relative mx-24">
//       <div className="container mx-auto px-4">
//         <div className="bg-blue-50 py-14 px-8  shadow-md">
//           <h2 className="text-5xl font-extrabold mb-8 text-center py-4">Send A Message</h2>
//           <form
//             action="https://php82.kreativdev.com/hotelia/demo/contact/send_mail"
//             method="POST"
//             className="py-5 mx-8"
//           >
//             <input type="hidden" name="_token" value="DPBAJJOyewIabGLYGTxTdDL581HMaFyuAEQ1a7QL" />

//             <div className="flex flex-wrap -mx-4">
//               {/* Full Name */}
//               <div className="w-full md:w-1/3 px-4 mb-4">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     name="full_name"
//                     placeholder="Full Name"
//                     className="w-full border border-gray-300  py-5 px-3 pr-10  focus:outline-none"
//                   />
//                   <FaUserAlt className="absolute right-4 top-4 text-[#FEA116]" />
//                 </div>
//               </div>

//               {/* Email */}
//               <div className="w-full md:w-1/3 px-4 mb-4">
//                 <div className="relative">
//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="Email Address"
//                     className="w-full border border-gray-300  py-5 px-3 pr-10 focus:outline-none"
//                   />
//                   <FaEnvelope className="absolute right-4 top-4 text-[#FEA116]" />
//                 </div>
//               </div>

//               {/* Subject */}
//               <div className="w-full md:w-1/3 px-4 mb-4">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     name="subject"
//                     placeholder="Email Subject"
//                     className="w-full border border-gray-300 py-5 px-3 pr-10 focus:outline-none"
//                   />
//                   <FaPencilAlt className="absolute right-4 top-4 text-[#FEA116]" />
//                 </div>
//               </div>

//               {/* Message */}
//               <div className="w-full px-4 mb-6">
//                 <div className="relative">
//                   <textarea
//                     name="message"
//                     placeholder="Write Message"
//                     className="w-full border border-gray-300  py-5 px-4 pr-10 h-32 resize-none focus:outline-none"
//                   ></textarea>
//                   <FaPencilAlt className="absolute right-4 top-4 text-[#FEA116]" />
//                 </div>
//               </div>

//               {/* Submit Button */}
//               <div className="w-full px-4 text-center">
//                 <button
//                   type="submit"
//                   className="bg-yellow-500 text-white font-bold py-6 px-20 rounded-full hover:bg-[#0F172B] transition-colors flex items-center uppercase justify-center mx-auto"
//                 >
//                   Send <FaLongArrowAltRight className="ml-2" />
//                 </button>
//               </div>
//             </div>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SendMailContact;
// import { FaUserAlt, FaEnvelope, FaPencilAlt, FaLongArrowAltRight } from "react-icons/fa";

// const SendMailContact = () => {
//   return (
//     <section className="py-20 md:py-[130px] relative px-4 md:px-24">
//       <div className="max-w-7xl mx-auto">
//         <div className="bg-blue-50 py-10 md:py-14 px-5 md:px-8 shadow-md rounded-xl">
//           <h2 className="text-3xl md:text-5xl font-extrabold mb-10 text-center">
//             Send A Message
//           </h2>

//           <form
//             action="https://php82.kreativdev.com/hotelia/demo/contact/send_mail"
//             method="POST"
//             className="space-y-8"
//           >
//             <input type="hidden" name="_token" value="DPBAJJOyewIabGLYGTxTdDL581HMaFyuAEQ1a7QL" />

//             {/* Row Inputs */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               {/* Full Name */}
//               <div className="relative">
//                 <input
//                   type="text"
//                   name="full_name"
//                   placeholder="Full Name"
//                   className="w-full border border-gray-300 py-4 px-3 pr-10 rounded-md focus:outline-none"
//                 />
//                 <FaUserAlt className="absolute right-4 top-4 text-[#FEA116]" />
//               </div>

//               {/* Email */}
//               <div className="relative">
//                 <input
//                   type="email"
//                   name="email"
//                   placeholder="Email Address"
//                   className="w-full border border-gray-300 py-4 px-3 pr-10 rounded-md focus:outline-none"
//                 />
//                 <FaEnvelope className="absolute right-4 top-4 text-[#FEA116]" />
//               </div>

//               {/* Subject */}
//               <div className="relative">
//                 <input
//                   type="text"
//                   name="subject"
//                   placeholder="Email Subject"
//                   className="w-full border border-gray-300 py-4 px-3 pr-10 rounded-md focus:outline-none"
//                 />
//                 <FaPencilAlt className="absolute right-4 top-4 text-[#FEA116]" />
//               </div>
//             </div>

//             {/* Message */}
//             <div className="relative">
//               <textarea
//                 name="message"
//                 placeholder="Write Message"
//                 className="w-full border border-gray-300 py-4 px-3 pr-10 rounded-md h-36 resize-none focus:outline-none"
//               ></textarea>
//               <FaPencilAlt className="absolute right-4 top-4 text-[#FEA116]" />
//             </div>

//             {/* Submit Button */}
//             <div className="text-center">
//               <button
//                 type="submit"
//                 className="bg-[#FEA116] text-white font-bold py-4 px-16 rounded-full uppercase 
//                 hover:bg-[#0F172B] transition-all flex items-center justify-center mx-auto text-lg"
//               >
//                 Send <FaLongArrowAltRight className="ml-2" />
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SendMailContact;









import React, { useState } from "react";
import { FaUserAlt, FaEnvelope, FaPencilAlt, FaLongArrowAltRight } from "react-icons/fa";

const SendMailContact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const response = await fetch("https://hms.itscripto.com/api/contact/send-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccessMsg("Message sent successfully");
        setFormData({ name: "", email: "", subject: "", message: "" });
        console.log("SEND MESSAGE",formData)
      } else {
        setErrorMsg("Something went wrong. Please try again.");
      }
    } catch (error) {
      setErrorMsg("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 md:py-[130px] relative px-4 md:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="bg-blue-50 py-10 md:py-14 px-5 md:px-8 shadow-md rounded-xl">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-10 text-center">
            Send A Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Row Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  placeholder=" Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 py-4 px-3 pr-10 rounded-md focus:outline-none"
                  required
                />
                <FaUserAlt className="absolute right-4 top-4 text-[#FEA116]" />
              </div>

              <div className="relative">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 py-4 px-3 pr-10 rounded-md focus:outline-none"
                  required
                />
                <FaEnvelope className="absolute right-4 top-4 text-[#FEA116]" />
              </div>

              <div className="relative">
                <input
                  type="text"
                  name="subject"
                  placeholder="Email Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full border border-gray-300 py-4 px-3 pr-10 rounded-md focus:outline-none"
                  required
                />
                <FaPencilAlt className="absolute right-4 top-4 text-[#FEA116]" />
              </div>
            </div>

            {/* Message */}
            <div className="relative">
              <textarea
                name="message"
                placeholder="Write Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full border border-gray-300 py-4 px-3 pr-10 rounded-md h-36 resize-none focus:outline-none"
                required
              ></textarea>
              <FaPencilAlt className="absolute right-4 top-4 text-[#FEA116]" />
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={loading}
                className={`bg-[#FEA116] text-white font-bold py-4 px-16 rounded-full uppercase flex items-center justify-center mx-auto text-lg transition-all ${
                  loading ? "bg-green-500" : ""
                }`}
              >
                {loading ? "Sending..." : "Send"} <FaLongArrowAltRight className="ml-2" />
              </button>
            </div>

            {/* Success/Error messages */}
            {successMsg && <p className="text-green-600 text-3xl font-bold mt-3 text-center">{successMsg}</p>}
            {errorMsg && <p className="text-red-600 mt-3 text-center">{errorMsg}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default SendMailContact;






