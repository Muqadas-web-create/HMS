import React, { useState, useEffect } from "react";
import { IoSearch } from "react-icons/io5";
import { FaAngleDoubleRight } from "react-icons/fa";



function RightSidebar() {
  const [sideBar, setSideBar] = useState([]);
  const IMAGE_BASE_URL = "https://hms.itscripto.com/uploads/blog/";

  useEffect(() => {
    fetch("https://hms.itscripto.com/api/latest-blogs")
      .then((res) => res.json())
      .then((result) => {
        setSideBar(result.data || []);
        console.log("latest blogs", result.data);
      })
      .catch((err) => console.log("API ERROR:", err));
  }, []);

  return (
    <div className="w-full lg:w-4/12 mt-10 lg:mt-0 pl-0 lg:pl-10">

      {/* SEARCH */}
      <div className="bg-[#FEA116] shadow py-7 px-3 mb-10">
        <h4 className="font-bold text-white text-2xl pl-5 mb-3">
          Search Here
        </h4>
        <div className="relative mx-5">
          <input
            type="text"
            placeholder="Search By Post Name"
            className="w-full px-5 py-7"
          />
          <button className="absolute right-3 top-2">
            <IoSearch className="mr-6 my-5 text-2xl" />
          </button>
        </div>
      </div>

      {/* CATEGORY */}
      <div className="bg-white shadow p-8 mb-10">
        <h4 className="font-bold text-2xl mb-4">Category</h4>
        <ul className="space-y-2">
          {["All", "Luxury", "Tour Places", "Vacations"].map((cat) => (
            <li
              key={cat}
              className="flex items-center gap-2 hover:text-[#FEA116]"
            >
              <FaAngleDoubleRight />
              <span>{cat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* LATEST POSTS (API) */}
      <div className="bg-white shadow p-6">
        <h4 className="font-extrabold text-2xl mb-4">Latest Posts</h4>

        <ul className="space-y-6">
          {sideBar.map((post) => (
            <li key={post.id} className="flex gap-4">
              <img
                src={`${IMAGE_BASE_URL}${post.image}`}
                alt={post.heading}
                className="w-20 h-12 object-cover"
              />

              <div>
                <h6 className="font-bold text-[#0F172B] hover:text-[#FEA116]">
                  {post.heading.slice(0, 40)}...
                </h6>
                <span className="text-sm text-gray-500">
                  {new Date(post.created_at).toDateString()}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default RightSidebar;
