// import React, { useState } from "react";

// const SignupArea = () => {
//   return (
//     <div className="user-area-section py-[120px]">
//       <div className="container mx-auto px-4">
//         <div className="flex justify-center">
//           <div className="w-full max-w-2xl"> {/* col-lg-8 equivalent */}

//             <div className="user-content bg-white">
//               <form
//                 action="https://php82.kreativdev.com/hotelia/demo/user/signup_submit"
//                 method="POST"
//               >
//                 <input
//                   type="hidden"
//                   name="_token"
//                   value="DPBAJJOyewIabGLYGTxTdDL581HMaFyuAEQ1a7QL"
//                 />

//                 {/* Username */}
//                 <div className="mb-6">
//                   <label className="block mb-2 text-gray-700 font-semibold">
//                     Username*
//                   </label>
//                   <input
//                     type="text"
//                     name="username"
//                     className="w-full border px-4 py-7 outline-none focus:border-[#FEA116]"
//                   />
//                 </div>

//                 {/* Email */}
//                 <div className="mb-6">
//                   <label className="block mb-2 text-gray-700 font-semibold">
//                     Email Address*
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     className="w-full border px-6 py-7  outline-none focus:border-[#FEA116]"
//                   />
//                 </div>

//                 {/* Password */}
//                 <div className="mb-6">
//                   <label className="block mb-2 text-gray-700 font-semibold">
//                     Password*
//                   </label>
//                   <input
//                     type="password"
//                     name="password"
//                     className="w-full border px-6 py-7  outline-none focus:border-[#FEA116]"
//                   />
//                 </div>

//                 {/* Confirm Password */}
//                 <div className="mb-6">
//                   <label className="block mb-2 text-gray-700 font-semibold">
//                     Confirm Password*
//                   </label>
//                   <input
//                     type="password"
//                     name="password_confirmation"
//                     className="w-full border px-6 py-3  outline-none focus:border-[#FEA116]"
//                   />
//                 </div>

//                 {/* Button */}
//                 <div>
//                   <button
//                     type="submit"
//                     className="btn bg-[#FEA116] text-white px-6 py-3 rounded-md font-bold hover:bg-orange-600 transition"
//                   >
//                     Sign Up
//                   </button>
//                 </div>

//               </form>
//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignupArea;
// import React, { useState } from "react";

// const SignupArea = () => {
//   const [form, setForm] = useState({
//     fname: "",
//     lname: "",
//     email: "",
//     password: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!form.fname.trim()) newErrors.fname = "First name is required";
//     if (!form.lname.trim()) newErrors.lname = "Last name is required";
//     if (!form.email.trim()) newErrors.email = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";
//     if (!form.password.trim()) newErrors.password = "Password is required";
//     return newErrors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const validationErrors = validate();
//     setErrors(validationErrors);
//     if (Object.keys(validationErrors).length !== 0) return;

//     setLoading(true);

//     try {
//       const response = await fetch("https://hms.itscripto.com/api/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           fname: form.fname,
//           lname: form.lname,
//           email: form.email,
//           password: form.password,
//           password_confirmation: form.password, // match the password exactly
//         }),
//       });

//       const data = await response.json();
//       console.log("Signup API response:", data);

//       if (!response.ok) {
//         throw new Error(data.message || "Signup failed");
//       }

//       alert("Signup successful!");
//       setForm({ fname: "", lname: "", email: "", password: "" });
//       setErrors({});
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="user-area-section py-[120px] bg-slate-400">
//       <div className="container mx-auto px-4">
//         <div className="flex justify-center">
//           <div className="w-full max-w-2xl">
//             <div className="user-content bg-white p-10">
//               <form onSubmit={handleSubmit}>
//                 {/* First Name */}
//                 <div className="mb-6">
//                   <label className="block mb-2 text-gray-700 font-semibold">
//                     First Name*
//                   </label>
//                   <input
//                     type="text"
//                     name="fname"
//                     value={form.fname}
//                     onChange={handleChange}
//                     className={`w-full border px-4 py-3 outline-none focus:border-[#FEA116] ${
//                       errors.fname ? "border-red-500" : ""
//                     }`}
//                   />
//                   {errors.fname && (
//                     <p className="text-red-500 text-sm mt-1">{errors.fname}</p>
//                   )}
//                 </div>

//                 {/* Last Name */}
//                 <div className="mb-6">
//                   <label className="block mb-2 text-gray-700 font-semibold">
//                     Last Name*
//                   </label>
//                   <input
//                     type="text"
//                     name="lname"
//                     value={form.lname}
//                     onChange={handleChange}
//                     className={`w-full border px-4 py-3 outline-none focus:border-[#FEA116] ${
//                       errors.lname ? "border-red-500" : ""
//                     }`}
//                   />
//                   {errors.lname && (
//                     <p className="text-red-500 text-sm mt-1">{errors.lname}</p>
//                   )}
//                 </div>

//                 {/* Email */}
//                 <div className="mb-6">
//                   <label className="block mb-2 text-gray-700 font-semibold">
//                     Email Address*
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={form.email}
//                     onChange={handleChange}
//                     className={`w-full border px-4 py-3 outline-none focus:border-[#FEA116] ${
//                       errors.email ? "border-red-500" : ""
//                     }`}
//                   />
//                   {errors.email && (
//                     <p className="text-red-500 text-sm mt-1">{errors.email}</p>
//                   )}
//                 </div>

//                 {/* Password */}
//                 <div className="mb-6">
//                   <label className="block mb-2 text-gray-700 font-semibold">
//                     Password*
//                   </label>
//                   <input
//                     type="password"
//                     name="password"
//                     value={form.password}
//                     onChange={handleChange}
//                     className={`w-full border px-4 py-3 outline-none focus:border-[#FEA116] ${
//                       errors.password ? "border-red-500" : ""
//                     }`}
//                   />
//                   {errors.password && (
//                     <p className="text-red-500 text-sm mt-1">{errors.password}</p>
//                   )}
//                 </div>

//                   <div className="mb-6">
//                   <label className="block mb-2 text-gray-700 font-semibold">
//                    Confirm Password*
//                   </label>
//                   <input
//                     type="password"
//                     name="password_confirmation"
//                     value={form.password}
//                     onChange={handleChange}
//                     className={`w-full border px-4 py-3 outline-none focus:border-[#FEA116] ${
//                       errors.password ? "border-red-500" : ""
//                     }`}
//                   />
//                   {errors.password && (
//                     <p className="text-red-500 text-sm mt-1">{errors.password}</p>
//                   )}
//                 </div>

//                 {/* Submit Button */}
//                 <div>
//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="bg-[#FEA116] text-white px-6 py-3 rounded-md font-bold hover:bg-orange-600 transition"
//                   >
//                     {loading ? "Signing up..." : "Sign Up"}
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignupArea;
import React, { useState } from "react";
const SignupArea = () => {
  const [form, setForm] = useState({
    fname: "",
    lname: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const validate = () => {
    const newErrors = {};

    // First & Last Name always validate on blur
    if (!form.fname.trim()) newErrors.fname = "First name is required";
    if (!form.lname.trim()) newErrors.lname = "Last name is required";

    // Other fields validate only after submit
    if (submitted) {
      if (!form.email.trim()) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";

      if (!form.password.trim()) newErrors.password = "Password is required";

      if (!form.password_confirmation.trim()) newErrors.password_confirmation = "Confirm password is required";
      else if (form.password_confirmation !== form.password) newErrors.password_confirmation = "Passwords do not match";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    const validationErrors = validate();
    setErrors(validationErrors);

    // Mark first & last name as touched so their errors show
    setTouched({
      ...touched,
      fname: true,
      lname: true,
    });

    if (Object.keys(validationErrors).length !== 0) return;

    setLoading(true);
    try {
      const response = await fetch("https://hms.itscripto.com/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fname: form.fname,
          lname: form.lname,
          email: form.email,
          password: form.password,
          password_confirmation: form.password_confirmation,
        }),
      });

      const data = await response.json();
      console.log("Signup API response:", data);

      if (!response.ok) throw new Error(data.message || "Signup failed");

      alert("Signup successful!");
      setForm({
        fname: "",
        lname: "",
        email: "",
        password: "",
        password_confirmation: "",
      });
      setErrors({});
      setTouched({});
      setSubmitted(false);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const validationErrors = validate();

  return (
    <div className="user-area-section py-[120px] ">
      <div className="container mx-auto px-4">
        <div className="flex  bg-gray-100 justify-center">
          <div className="w-full pt-4 max-w-4xl">
            <div className="user-content   p-10">
              <form onSubmit={handleSubmit}>

                {/* First Name + Last Name */}
                <div className="mb-6 flex gap-4">
                  <div className="flex-1">
                    <label className="block mb-2 text-gray-700 font-semibold">First Name*</label>
                    <input
                      type="text"
                      name="fname"
                      value={form.fname}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-96 border px-4 py-2 outline-none focus:border-[#FEA116] ${touched.fname && validationErrors.fname ? "border-red-500" : ""}`}
                    />
                    {touched.fname && validationErrors.fname && (
                      <p className="text-red-500 text-sm mt-1">{validationErrors.fname}</p>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="block mb-2 text-gray-700 font-semibold">Last Name*</label>
                    <input
                      type="text"
                      name="lname"
                      value={form.lname}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-96 border px-4 py-2 outline-none focus:border-[#FEA116] ${touched.lname && validationErrors.lname ? "border-red-500" : ""}`}
                    />
                    {touched.lname && validationErrors.lname && (
                      <p className="text-red-500 text-sm mt-1">{validationErrors.lname}</p>
                    )}
                  </div>
                </div>

                {/* Email + Password */}
                <div className="mb-6 flex gap-4">
                  <div className="flex-1">
                    <label className="block mb-2 text-gray-700 font-semibold">Email Address*</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className={`w-96 border px-4 py-2 outline-none focus:border-[#FEA116] ${validationErrors.email ? "border-red-500" : ""}`}
                    />
                    {validationErrors.email && (
                      <p className="text-red-500 text-sm mt-1">{validationErrors.email}</p>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="block mb-2 text-gray-700 font-semibold">Password*</label>
                    <input
                      type="password"
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      className={`w-96 border px-4 py-2 outline-none focus:border-[#FEA116] ${validationErrors.password ? "border-red-500" : ""}`}
                    />
                    {validationErrors.password && (
                      <p className="text-red-500 text-sm mt-1">{validationErrors.password}</p>
                    )}
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="mb-6">
                  <label className="block mb-2 text-gray-700 font-semibold">Confirm Password*</label>
                  <input
                    type="password"
                    name="password_confirmation"
                    value={form.password_confirmation}
                    onChange={handleChange}
                    className={`w-96 border px-4 py-2 outline-none focus:border-[#FEA116] ${validationErrors.password_confirmation ? "border-red-500" : ""}`}
                  />
                  {validationErrors.password_confirmation && (
                    <p className="text-red-500 text-sm mt-1">{validationErrors.password_confirmation}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#FEA116] text-white px-6 py-3 rounded-md font-bold hover:bg-orange-600 transition"
                  >
                    {loading ? "Signing up..." : "Sign Up"}
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupArea;
