// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { FaGoogle } from "react-icons/fa";

// const LoginArea = () => {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [errors, setErrors] = useState({});

//   // Handle input
//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // Email validation
//   const validateEmail = (email) => {
//     return /\S+@\S+\.\S+/.test(email);
//   };

//   // Submit handler
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     let newErrors = {};

//     if (!form.email.trim()) {
//       newErrors.email = "Email is required";
//     } else if (!validateEmail(form.email)) {
//       newErrors.email = "Invalid email format";
//     }

//     if (!form.password.trim()) {
//       newErrors.password = "Password is required";
//     }

//     setErrors(newErrors);

//     if (Object.keys(newErrors).length === 0) {
//       console.log("Form submitted:", form);
//       alert("Login Successful!");
//     }
//   };

//   return (
//     <div className="user-area-section py-28 bg-white">
//       <div className="container bg-zinc-100 mx-auto px-4">
//         <div className="flex justify-center">

//           {/* MAIN CONTAINER WIDE */}
//           <div className="w-full max-w-3xl">

//             {/* Google Login */}
//             <div className="my-6 flex justify-center">
//               <a
//                 className="px-52 py-4 text-lg flex items-center justify-center uppercase gap-4 bg-yellow-400 text-white font-bold hover:bg-blue-500 transition"
//                 href="https://php82.kreativdev.com/hotelia/demo/user/login/google"
//               >
//                 <FaGoogle className="text-2xl" />
//                 Login via Google
//               </a>
//             </div>

//             {/* Form */}
//             <div className=" p-10  w-full">
//               <form onSubmit={handleSubmit}>

//                 {/* Email */}
//                 <div className="mb-5">
//                   <label className="block mb-2 text-gray-700 font-semibold">
//                     Email Address*
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={form.email}
//                     onChange={handleChange}
//                     className={`w-full px-4 py-8  outline-none ${
//                       errors.email
//                         ? "border-red-500"
//                         : "focus:border-orange-500 focus:ring-orange-500"
//                     }`}
//                   />

//                   {errors.email && (
//                     <p className="text-red-500 text-sm mt-1">{errors.email}</p>
//                   )}
//                 </div>

//                 {/* Password */}
//                 <div className="mb-5">
//                   <label className="block mb-2 text-gray-700 font-semibold">
//                     Password*
//                   </label>
//                   <input
//                     type="password"
//                     name="password"
//                     value={form.password}
//                     onChange={handleChange}
//                     className={`w-full px-4 py-8  outline-none ${
//                       errors.password
//                         ? "border-red-500"
//                         : "focus:border-orange-500 focus:ring-orange-500"
//                     }`}
//                   />

//                   {errors.password && (
//                     <p className="text-red-500 text-sm mt-1">
//                       {errors.password}
//                     </p>
//                   )}
//                 </div>

//                 {/* Buttons */}
//                 <div className="flex items-center justify-between mt-6">
//                   <button
//                     type="submit"
//                     className="bg-[#FEA116] uppercase text-white px-7 py-3  font-semibold hover:bg-blue-500 transition"
//                   >
//                     Log In
//                   </button>

//                   <Link
//                     to="/forget-password"
//                     className="text-gray-700 hover:text-[#FEA116] font-medium"
//                   >
//                     Lost your password?
//                   </Link>
//                 </div>
//               </form>
//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginArea;

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";

const LoginArea = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(""); // To display success message
  const navigate = useNavigate();

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Email validation
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg(""); // reset success message

    let newErrors = {};

    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!validateEmail(form.email)) newErrors.email = "Invalid email format";

    if (!form.password.trim()) newErrors.password = "Password is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length !== 0) return;

    setLoading(true);

    try {
      const response = await fetch("https://hms.itscripto.com/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      console.log("API response:", data); 

      if (!response.ok) throw new Error(data.message || "Login failed");

      setSuccessMsg("Login successful!"); 

      if (data.token) localStorage.setItem("authToken", data.token);

    } catch (err) {
      alert(err.message); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-area-section py-28 bg-white">
      <div className="container bg-zinc-100 mx-auto px-4">
        <div className="flex justify-center">
          <div className="w-full max-w-3xl">
            {/* Google Login */}
            <div className="my-6 flex justify-center">
              <a
                className="px-40 py-4 text-lg flex items-center justify-center uppercase gap-4 bg-yellow-400 text-white font-bold hover:bg-blue-500 transition"
                href="https://php82.kreativdev.com/hotelia/demo/user/login/google"
              >
                <FaGoogle className="text-2xl" />
                Login via Google
              </a>
            </div>

            {/* Form */}
            <div className="p-10 w-full">
              <form onSubmit={handleSubmit}>
                {/* Email */}
                <div className="mb-5">
                  <label className="block mb-2 text-gray-700 font-semibold">
                    Email Address*
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className={`w-96 px-4 py-2 outline-none border ${
                      errors.email
                        ? "border-red-500"
                        : "focus:border-orange-500 focus:ring-orange-500"
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                {/* Password */}
                <div className="mb-5">
                  <label className="block mb-2 text-gray-700 font-semibold">
                    Password*
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    className={`w-96 px-4 py-2 outline-none border ${
                      errors.password
                        ? "border-red-500"
                        : "focus:border-orange-500 focus:ring-orange-500"
                    }`}
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-between mt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#FEA116] uppercase text-white px-7 py-3 font-semibold hover:bg-blue-500 transition"
                  >
                    {loading ? "Logging in..." : "Log In"}
                  </button>

                  <Link
                    to="/forget-password"
                    className="text-gray-700 hover:text-[#FEA116] font-medium"
                  >
                    Lost your password?
                  </Link>
                </div>

                {/* Success message */}
                {successMsg && <p className="text-green-600 mt-4">{successMsg}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginArea;
