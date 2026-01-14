// import React, { useState } from "react";

// export default function CommentForm() {
//   //  single variable to store all fields
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });
//  const [loading,setLoading]=useState(false);
//   //  destructuring
//   const { name, email, message } = formData;

//   //  handle input change
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   //  handle form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//    setLoading(true);
//     console.log("Comment Data:", formData);

  

//   try{
//     const response = await fetch("https://hms.itscripto.com/api/comments",{
//         method:"POST",
//         headers:{
//             "content-Type":"application/json",
//         },
//         body:JSON.stringify(formData),
//     });
//     if(response.ok){
//         const data = await response.json();
//         console.log("response",data);
//         toast.success("Message sent successfully! ")
//         setFormData({name:"",email:"",message:""});
//     }else{
//         const errorText = await response.text();
//         console.error("error",errorText);
//     }
//   }catch(error){
//     console.error("fetch error:",error);
//   }finally{
//     setLoading(false);
//   };
//   };
//   return (
//     <div className="comment-form mt-10">
//       <h3 className="text-2xl font-bold mb-6">Leave a Comment</h3>

//       <form className="space-y-6" onSubmit={handleSubmit}>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <input
//             type="text"
//             name="name"
//             placeholder="Enter Name"
//             value={name}
//             onChange={handleChange}
//             className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#AE7D54] outline-none"
//             required
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Enter Email"
//             value={email}
//             onChange={handleChange}
//             className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#AE7D54] outline-none"
//             required
//           />
//         </div>

//         <textarea
//           rows="5"
//           name="message"
//           placeholder="Enter Message"
//           value={message}
//           onChange={handleChange}
//           className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#AE7D54] outline-none"
//           required
//         ></textarea>

//         <button
//           type="submit"
//           className="theme-btn inline-block px-8 py-3 bg-[#AE7D54] text-white font-semibold rounded hover:bg-black transition-all"
//         >
//           Submit Comment
//         </button>
//       </form>
//     </div>
//   );
// }
import React, { useState } from "react";
import { useParams } from "react-router-dom";

export default function CommentForm({ blogID }) {
  // single variable to store all fields
    const { id } = useParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    comment: "",
    blog_id: id || "", 
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [buttonClicked, setButtonClicked] = useState(false); // new state
  const [errorMsg, setErrorMsg] = useState("");


  const { name, email, comment } = formData;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value, blog_id: id }); // ensure blogID always set
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");
   setButtonClicked(true); 

    try {
      const response = await fetch("https://hms.itscripto.com/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("response", data);

        setSuccessMsg("Comment submitted successfully");
        setFormData({ name: "", email: "", comment: "", blogID: id }); 
      } else {
        const errorText = await response.text();
        console.error("error", errorText);
      }
    } catch (error) {
      setErrorMsg("Something went wrong ");
      console.error("fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="comment-form mt-10">
      <h3 className="text-2xl font-bold mb-6">Leave a Comment</h3>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={name}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#AE7D54] outline-none"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={email}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#AE7D54] outline-none"
            required
          />
        </div>

        <textarea
          rows="5"
          name="comment"
          placeholder="Enter comment"
          value={comment}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#AE7D54] outline-none"
          required
        ></textarea>

        {/* <button
          type="submit"
          className="theme-btn inline-block px-8 py-3 bg-[#AE7D54] text-white font-semibold rounded hover:bg-black transition-all"
        >
          Submit Comment
        </button>

        {successMsg && (
          <p className="text-green-600 mt-3">{successMsg}</p>
        )} */}
     <button
    type="submit"
    disabled={loading} // disable button while submitting
    className={`theme-btn inline-block px-8 py-3 font-semibold rounded transition-all ${
    errorMsg
      ? "bg-red-500 text-white"       // error → red
      : buttonClicked
      ? "bg-green-500 text-white"     // clicked → green
      : "bg-[#AE7D54] text-white hover:bg-black" // default
  }`}
>
  {loading ? "Submitting..." : "Submit Comment"}
</button>

{/* Messages show below button */}
{successMsg && <p className="text-blue-500 font-bold text-3xl mt-3">{successMsg}</p>}
{errorMsg && <p className="text-red-600 mt-3">{errorMsg}</p>}

      </form>
    </div>
  );
}
