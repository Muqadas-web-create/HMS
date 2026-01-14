// import React from 'react'
// import userImg from "../../img/users/1668590377.png";

// function Tabs() {
//   return (
//    <div>
//      <div className="flex flex-wrap">
//        <div className="w-1/4">
//         <ul className="flex flex-col space-y-4">
//             {/* Room Details */}
//       <li>
//         <a href="#desc" className="font-bold text-[#FEA116] relative inline-block pb-1">
//           Room Details
//           <span className="block h-[2px] bg-[#FEA116] w-48 mt-1"></span>
//         </a>
//       </li>
    
//       {/* Amenities */}
//       <li>
//         <a href="#amm" className="font-bold relative text-[#343a40] inline-block pb-1">
//           Amenities
//           <span className="block h-[1px] bg-[#6c757d] w-48 mt-1"></span>
//         </a>
//       </li>
    
//       {/* Reviews */}
//       <li>
//         <a href="#reviews" className="font-bold relative text-[#343a40] inline-block pb-1">
//           Reviews
//           <span className="block h-[1px] bg-[#6c757d] w-48 mt-1"></span>
//         </a>
//       </li>
//     </ul>
//    </div>
//                <div className="w-3/4">
//                 <div id="desc" className="tab-content mb-4">
//                 <h5 className="text-xl font-bold  mb-2 ml-4">Room Details</h5>
//                <p className="text-justify p-3 -mt-4  leading-7 text-[#6c757d]  mx-3">
//                         It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).
    
//                         </p>
//                       </div>
    
//                       <div id="amm" className="tab-content hidden mb-4">
//                         <h5 className="text-xl font-semibold mb-2">Amenities</h5>
//                         <div className="flex flex-wrap gap-2">
//                           <span className="bg-gray-200 px-2 py-1 rounded">Free Wifi</span>
//                           <span className="bg-gray-200 px-2 py-1 rounded">Family Rooms</span>
//                           <span className="bg-gray-200 px-2 py-1 rounded">Non Smoking Rooms</span>
//                           <span className="bg-gray-200 px-2 py-1 rounded">Gym / Fitness Centre</span>
//                         </div>
//                       </div>
    
//                       <div id="reviews" className="tab-content hidden mb-4">
//                         <h5 className="text-xl font-semibold mb-2">Reviews</h5>
//                         <div className="flex items-start mb-4">
//                           <img src={userImg} alt="user" className="w-12 h-12 rounded-full mr-3" />
//                           <div>
//                             <h6 className="font-semibold">Juan Johnson <span className="text-gray-500">22 Dec 2021</span></h6>
//                             <p>Great Service. Will book again</p>
//                             <div className="text-yellow-500">★★★★</div>
//                           </div>
//                         </div>
//                         <p>Please <a href="/user/login" className="underline">Login</a> to give your review.</p>
//                       </div>
//                     </div>
//                   </div>
//               </div>
//   )
// }

// export default Tabs












import React, { useState } from "react";
import userImg from "../../img/users/1668590377.png";

function Tabs({ roomsDetail }) {
  const [activeTab, setActiveTab] = useState("desc");

  return (
    <div>
      <div className="flex flex-wrap">
        {/* LEFT TABS */}
        <div className="w-1/4">
          <ul className="flex flex-col space-y-4">
            {/* Room Details */}
            <li>
              <button
                onClick={() => setActiveTab("desc")}
                className={`font-bold text-left ${
                  activeTab === "desc" ? "text-[#FEA116]" : "text-[#343a40]"
                }`}
              >
                Room Details
                <span
                  className={`block mt-1 ${
                    activeTab === "desc"
                      ? "h-[2px] bg-[#FEA116]"
                      : "h-[1px] bg-[#6c757d]"
                  } w-48`}
                ></span>
              </button>
            </li>

            {/* Amenities */}
            <li>
              <button
                onClick={() => setActiveTab("amm")}
                className={`font-bold text-left ${
                  activeTab === "amm" ? "text-[#FEA116]" : "text-[#343a40]"
                }`}
              >
                Amenities
                <span
                  className={`block mt-1 ${
                    activeTab === "amm"
                      ? "h-[2px] bg-[#FEA116]"
                      : "h-[1px] bg-[#6c757d]"
                  } w-48`}
                ></span>
              </button>
            </li>

            {/* Reviews */}
            <li>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`font-bold text-left ${
                  activeTab === "reviews" ? "text-[#FEA116]" : "text-[#343a40]"
                }`}
              >
                Reviews
                <span
                  className={`block mt-1 ${
                    activeTab === "reviews"
                      ? "h-[2px] bg-[#FEA116]"
                      : "h-[1px] bg-[#6c757d]"
                  } w-48`}
                ></span>
              </button>
            </li>
          </ul>
        </div>

        {/* RIGHT CONTENT */}
        <div className="w-3/4">
          {/* Room Details */}
          {activeTab === "desc" && (
            <div className="mb-4">
              <h5 className="text-xl font-bold mb-2 ml-4">
                Room Details
              </h5>
              <p className="text-justify p-3 -mt-4 leading-7 text-[#6c757d] mx-3">
                {roomsDetail?.details ||
                  "Room details will appear here."}
              </p>
            </div>
          )}

          {/* Amenities */}
          {activeTab === "amm" && (
            <div className="mb-4">
              <h5 className="text-xl font-semibold mb-2">Amenities</h5>
              <div className="flex flex-wrap gap-2">
                {roomsDetail?.amenities?.map((item, index) => (
                  <span
                    key={index}
                    className="bg-gray-200 px-3 py-1 rounded text-sm font-semibold"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Reviews */}
          {activeTab === "reviews" && (
            <div className="mb-4">
              <h5 className="text-xl font-semibold mb-2">Reviews</h5>

              <div className="flex items-start mb-4">
                <img
                  src={userImg}
                  alt="user"
                  className="w-12 h-12 rounded-full mr-3"
                />
                <div>
                  <h6 className="font-semibold">
                    Juan Johnson{" "}
                    <span className="text-gray-500 text-sm">
                      22 Dec 2021
                    </span>
                  </h6>
                  <p className="text-[#6c757d]">
                    Great Service. Will book again
                  </p>
                  <div className="text-yellow-500">★★★★☆</div>
                </div>
              </div>

              <p className="text-sm">
                Please{" "}
                <a href="/user/login" className="underline text-[#FEA116]">
                  Login
                </a>{" "}
                to give your review.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Tabs;











