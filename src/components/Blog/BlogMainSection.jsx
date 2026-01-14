
// import React from "react";
// import { FaUser, FaComments, FaArrowRight } from "react-icons/fa";
// import { Link } from "react-router-dom";

// export default function NewsGrid() {
//   // Array of 9 different images from Hoteler template
//   const images = [
//     "https://html.kodesolution.com/2025/hoteler-html/images/resource/news-1.jpg",
//     "https://html.kodesolution.com/2025/hoteler-html/images/resource/news-2.jpg",
//     "https://html.kodesolution.com/2025/hoteler-html/images/resource/news-3.jpg",
//     "https://html.kodesolution.com/2025/hoteler-html/images/resource/news-1.jpg",
//     "https://html.kodesolution.com/2025/hoteler-html/images/resource/news-2.jpg",
//     "https://html.kodesolution.com/2025/hoteler-html/images/resource/news-3.jpg",

//   ];

//   return (
//     <section className="py-12">
//       <div className="container mx-auto px-4">
//         <div className="flex flex-wrap -mx-4">
//           {images.map((img, index) => (
//             <article key={index} className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8">
//               <div className="relative animate-fadeInUp">
//                 <div className="overflow-hidden animate-fadeInLeft relative">

//                   {/* Image + date badge */}
//                   <div className="relative group animate-fadeInUp">
//                     <a href="#" className="block">
//                       <img
//                         src={img}
//                         alt={`news ${index + 1}`}
//                         className="w-full h-80 object-cover transform transition-transform duration-500 group-hover:scale-110"
//                       />
//                     </a>

//                     <span className="absolute left-2 bottom-4 bg-black text-white text-center px-1 py-3 font-semibold text-sm shadow">
//                       <div className="text-xl leading-none">DEC</div>
//                       <div className="text-xl pt-3 font-bold">20</div>
//                     </span>
//                   </div>

//                   {/* Content container */}
//                   <div className="bg-white shadow-lg py-6 px-5 w-5/6 ml-auto -mt-14 mb-2 relative z-10">
//                     <ul className="flex items-center gap-4 text-sm mb-3">
//                       <li className="flex items-center text-black gap-2">
//                         <FaUser className="text-[#AE7D54]" /> Admin
//                       </li>
//                       <li className="flex items-center text-black gap-2">
//                         <FaComments className="text-[#AE7D54]" /> October 19, 2025
//                       </li>
//                     </ul>

//                     <h4 className="text-xl font-semibold mb-4 leading-tight text-black">
//                       <a href="#" className="hover:text-[#AE7D54]">
//                         Restore Lighting Design in The Hotel
//                       </a>
//                     </h4>

//                   <Link
//              to="/blogDetail"
//              className="group inline-flex items-center gap-2 text-sm px-20 py-1 font-extrabold bg-slate-300 text-black relative overflow-hidden transition-colors duration-300"
//             >
//             {/* Text stays black + always visible */}
//             <span className="relative z-10 text-nowrap text-black">Read More</span>

//          {/* Arrow stays above background + moves right */}
//           <FaArrowRight className="relative z-10 text-black transition-transform duration-300 group-hover:translate-x-2" />

//           {/* Animated background sliding */}
//           <span className="absolute inset-0 bg-[#AE7D54] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 z-0"></span>
//        </Link>

//                   </div>

//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import { FaUser, FaComments, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";

const IMAGE_BASE_URL = "https://hms.itscripto.com/uploads/blog/";

export default function NewsGrid() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://hms.itscripto.com/api/website-blogs")
      .then((res) => res.json())
      .then((result) => {
        setBlogs(result.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API ERROR:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="py-20 text-center text-xl font-semibold">
        Loading blogs...
      </section>
    );
  }

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap -mx-4">

          {blogs.map((blog) => {
            const date = new Date(blog.created_at);
            const day = date.getDate();
            const month = date.toLocaleString("default", { month: "short" });

            return (
              <article
                key={blog.id}
                className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8"
              >
                <div className="relative">

                  {/* IMAGE */}
                  <div className="relative group overflow-hidden">
                    <img
                      src={`${IMAGE_BASE_URL}${blog.image}`}
                      alt={blog.heading}
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* DATE BADGE */}
                    <span className="absolute left-2 bottom-4 bg-black text-white text-center px-2 py-3 font-semibold text-sm shadow">
                      <div className="text-lg leading-none uppercase">
                        {month}
                      </div>
                      <div className="text-xl font-bold">{day}</div>
                    </span>
                  </div>

                  {/* CONTENT */}
                  <div className="bg-white shadow-lg py-6 px-5 w-5/6 ml-auto -mt-14 relative z-10">
                    <ul className="flex items-center gap-4 text-sm mb-3">
                      <li className="flex items-center gap-2">
                        <FaUser className="text-[#AE7D54]" />
                        {blog.author_name}
                      </li>
                      <li className="flex items-center gap-2">
                        <FaComments className="text-[#AE7D54]" />
                        {date.toDateString()}
                      </li>
                    </ul>

                    <h4 className="text-xl font-semibold mb-4 leading-tight">
                      <Link
                        to={`/blogDetail/${blog.id}`}
                        className="hover:text-[#AE7D54]"
                      >
                        {blog.heading}
                      </Link>
                    </h4>

                    {/* READ MORE BUTTON */}
                    <Link
                      to={`/blogDetail/${blog.id}`}
                      className="group inline-flex items-center gap-2 text-sm px-6 py-2 font-extrabold bg-slate-300 text-black relative overflow-hidden"
                    >
                      <span className="relative z-10">Read More</span>
                      <FaArrowRight className="relative z-10 transition-transform duration-300 group-hover:translate-x-2" />
                      <span className="absolute inset-0 bg-[#AE7D54] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"></span>
                    </Link>
                  </div>

                </div>
              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}
