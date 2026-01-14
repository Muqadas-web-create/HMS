
import { FaArrowRight } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";
import { FaRegCalendarAlt } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { FaAngleDoubleRight } from "react-icons/fa"
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";

// ---- Image Imports ----
import BlogDetailComments from "../BlogDetailComments/BlogDetailComments";
import RightSidebar from "../RightSidebar/RightSidebar";

const AllBlogSection = () => {
const [blogDetail, setBlogDetail] = useState(null);
const IMAGE_BASE_URL = "https://hms.itscripto.com/uploads/blog/";

  //  useEffect(() => {
  //   fetch("https://hms.itscripto.com/api/blogs/6")
  //     .then((res) => res.json())
  //     .then((result) => {
  //       setBlogDetail(result.data || []);
  //       console.log("blog detail",result)
  //     })
  //     .catch((err) => console.log("API ERROR:", err));
  // }, []);
  const { id } = useParams();

useEffect(() => {
  fetch(`https://hms.itscripto.com/api/blogs/${id}`)
    .then((res) => res.json())
    .then((result) => {
      setBlogDetail(result.data);
      console.log("blogDetailData:",result.data)
    })
    .catch((err) => console.log("API ERROR:", err));
}, [id]);

  
  return (
    <section className="bg-[#f1f8ff] py-[130px]">
    
      <div className="container mx-auto">
        <div className="flex flex-wrap">
          {/* Left Side Blogs */}
          <div className="w-full lg:w-8/12">
       {blogDetail && (
  <div className="bg-white shadow ml-5 mb-10">

    <div className="overflow-hidden">
      <img
        src={`${IMAGE_BASE_URL}${blogDetail.image}`}
        alt={blogDetail.heading}
        className="w-full object-cover transition-transform duration-500 hover:scale-110"
      />
    </div>

    <div className="py-8 pl-8 pr-6">
      <ul className="flex gap-6 text-gray-500 text-sm">
        <li className="flex items-center gap-1">
          <FaUserAlt className="text-[#FEA116]" />
          {blogDetail.author_name}
        </li>

        <li className="flex items-center gap-1">
          <FaRegCalendarAlt className="text-[#FEA116]" />
          {new Date(blogDetail.created_at).toDateString()}
        </li>
      </ul>

      <h3 className="text-4xl font-bold mt-6 text-[#0F172B]">
        {blogDetail.heading}
      </h3>

      <p className="mt-6 text-gray-600 leading-7">
        {blogDetail.description}
      </p>

      <Link
        to="/blogs"
        className="inline-flex items-center gap-3 mt-8 bg-[#FEA116] text-white px-7 py-4 rounded-full uppercase"
      >
        Back to Blogs <FaArrowRight />
      </Link>
    </div>

  </div>
)}


          <BlogDetailComments/>           
          </div>

          {/* Right Sidebar */}
           <RightSidebar/>
          {/* <div className="w-full lg:w-4/12 mt-10 lg:mt-0 pl-0 lg:pl-10">

            <div className="bg-[#FEA116] shadow py-7 px-3  mb-10">
              <h4 className="font-bold text-white text-2xl pl-5 mb-3">Search Here</h4>
              <div className="relative mx-5">
                <input
                  type="text"
                  placeholder=
                  "Search By Post Name"
                  className="w-full border   placeholder-gray-600 font-semibold   px-5 py-7"
                />
                <button className="absolute right-3 top-2 text-gray-600">
                  <IoSearch className="mr-6 my-5 text-2xl" />

                </button>
              </div>
            </div>

            <div className="bg-white shadow  p-8 mb-10">
           <h4 className="font-bold mb-4 inline-block text-[#0F172B] text-2xl relative
             before:content-[''] before:absolute before:left-0 before:bottom-[-6px]
             before:w-2/4 before:h-[4px] before:bg-[#FEA116]
             after:content-[''] after:absolute after:right-0 after:bottom-[-6px]
             after:w-2/6 after:h-[4px] after:bg-[#FEA116]
          ">
          Category
          </h4>

             <ul className="space-y-2 pt-4">
  <li className="flex items-center gap-2 text-[#FEA116]">
    <FaAngleDoubleRight />
    <a>All</a>
  </li>

  <li className="flex items-center gap-2 hover:text-[#FEA116]">
    <FaAngleDoubleRight />
    <a>Luxury</a>
  </li>

  <li className="flex items-center gap-2 hover:text-[#FEA116]">
    <FaAngleDoubleRight />
    <a>Tour Places</a>
  </li>

  <li className="flex items-center gap-2 hover:text-[#FEA116]">
    <FaAngleDoubleRight />
    <a>Vacations</a>
  </li>
            </ul>

            </div>

            <div className="bg-white shadow p-6">
           <h4 className="font-extrabold mb-4 inline-block text-[#0F172B]  text-2xl relative
             before:content-[''] before:absolute before:left-0 before:bottom-[-6px]
             before:w-2/4 before:h-[4px] before:bg-[#FEA116]
             after:content-[''] after:absolute after:right-0 after:bottom-[-6px]
             after:w-2/6 after:h-[4px] after:bg-[#FEA116]
          ">
          Latest Posts
          </h4>
              <ul className="space-y-7 pt-6 relative">

                <li className="flex gap-4">
                  <img src={r1} className="w-20 h-10 mt-5 object-cover " />
                  <div>
                    <h6 className="text-xl font-bold hover:text-[#FEA116] text-[#0F172B] ">
                      Top 10 Things to Do in Melbourne...
                    </h6>
                    <span className="text-gray-500 text-sm">June 14, 2021</span>
                  </div>
                </li>
               <div className="border-t border-gray-300 my-2"></div>

                <li className="flex gap-4">
                  <img src={r2} className="w-20 h-10 mt-5 object-cover" />
                  <div>
                    <h6 className="text-xl font-bold hover:text-[#FEA116] text-[#0F172B] ">
                      Unique Travel Ideas That Don’t...
                    </h6>
                    <span className="text-gray-500 text-sm">June 14, 2021</span>
                  </div>
                </li>
                <div className="border-t border-gray-300 my-2"></div>
                <li className="flex gap-4">
                  <img src={r3} className="w-20 h-10 mt-5 object-cover" />
                  <div>
                    <h6 className="text-xl font-bold hover:text-[#FEA116] text-[#0F172B]">
                      The Best Beaches in the Philippines...
                    </h6>
                    <span className="text-gray-500 text-sm">June 14, 2021</span>
                  </div>
                </li>
               <div className="border-t border-gray-300 my-2"></div>
                <li className="flex gap-4">
                  <img src={r4} className="w-20 h-10 mt-5 object-cover" />
                  <div>
                    <h6 className="text-xl font-bold hover:text-[#FEA116] text-[#0F172B]">
                      5 Of the Best Places to Spend...
                    </h6>
                    <span className="text-gray-500 text-sm">June 14, 2021</span>
                  </div>
                </li>
               <div className="border-t border-gray-300 my-2"></div>

                <li className="flex gap-4">
                  <img src={r5} className="w-20 h-10 mt-5 object-cover" />
                  <div>
                    <h6 className="text-xl font-bold hover:text-[#FEA116] text-[#0F172B]">
                      World’s Best Virgin Pina Colada...
                    </h6>
                    <span className="text-gray-500 text-sm">June 14, 2021</span>
                  </div>
                </li>

              </ul>
            </div>

          </div> */}

        </div>
      </div>
    </section>
  );
};

export default AllBlogSection;
