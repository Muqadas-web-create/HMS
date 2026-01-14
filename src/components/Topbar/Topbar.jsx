
// import React from "react";
// import { 
//   FaMapMarkerAlt, 
//   FaPhone, 
//   FaSignInAlt, 
//   FaUserPlus, 
//   FaFacebookF, 
//   FaGoogle, 
//   FaInstagram, 
//   FaTwitter 
// } from "react-icons/fa";

// const Header = () => {
//   return (
//     <div className="w-full">
//       {/* Top Bar */}
//       <div className="bg-white py-5 md:hidden">
//         <div className="container mx-auto px-4 flex items-center justify-between">
//           {/* Contact Info */}
//      <div className="hidden md:flex items-center space-x-6 text-[#6c757d] text-[18px] ml-28">
//             <span className="flex items-center gap-2">
//               <FaMapMarkerAlt className="text-[#FEA116]" />
//               Dhaka, Bangladesh
//             </span>
//             <span className="flex items-center gap-2">
//               <FaPhone className="text-[#FEA116]" />
//               0123456789
//             </span>
//           </div>

//           {/* Login/Signup + Social */}
//           <div className="flex  items-center gap-9 ">
//             {/* Login/Signup */}
//             <ul className="flex items-center text-[17px] gap-5 text-[#6c757d]">
//               <li>
//                 <a 
//                   href="user/login.html" 
//                   className="flex items-center gap-1 hover:text-[#FEA116] transition"
//                 >
//                   <FaSignInAlt /> Login
//                 </a>
//               </li>
//               <li>
//                 <a 
//                   href="user/signup.html" 
//                   className="flex items-center gap-1 hover:text-[#FEA116] transition"
//                 >
//                   <FaUserPlus /> Signup
//                 </a>
//               </li>
//             </ul>

//             {/* Social Icons */}
//             <ul className="hidden md:flex items-center gap-4 text-[18px] text-[#6c757d]">
//               <li>
//                 <a href="https://www.facebook.com/" className="hover:text-[#FEA116]">
//                   <FaFacebookF />
//                 </a>
//               </li>
//               <li>
//                 <a href="https://www.google.com/" className="hover:text-[#FEA116]">
//                   <FaGoogle />
//                 </a>
//               </li>
//               <li>
//                 <a href="https://www.instagram.com/" className="hover:text-[#FEA116]">
//                   <FaInstagram />
//                 </a>
//               </li>
//               <li>
//                 <a href="https://www.twitter.com/" className="hover:text-[#FEA116]">
//                   <FaTwitter />
//                 </a>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Header;

import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";

import { 
  FaMapMarkerAlt, 
  FaPhone, 
  FaSignInAlt, 
  FaUserPlus, 
  FaFacebookF, 
  FaGoogle, 
  FaInstagram, 
  FaTwitter 
} from "react-icons/fa";

const Header = () => {
    const [headerData, setHeaderData] = useState(null);
    useEffect(()=>{
    fetch("https://hms.itscripto.com/api/homepage/header")
    .then((res)=> res.json())
    .then((result)=>{
      setHeaderData(result.data);
      console.log("API data:", result.data);
    })
    .catch((err)=>{
      console.log(err);
    });
  },
[]);
console.log(headerData);
  return (
    <div className="w-full">
      {/* Mobile Top Bar */}
      <div className="bg-[#f1f8ff] py-4 md:hidden">
        <div className="flex justify-center items-center gap-6">
          <Link
            to="/login" 
            className="flex items-center gap-2 text-[#6c757d] text-[16px] hover:text-[#FEA116] transition "
          >
            <FaSignInAlt /> Login
          </Link>
          <Link
            to="/signup" 
            className="flex items-center gap-2 text-[#6c757d] text-[16px] hover:text-[#FEA116] transition "
          >
            <FaUserPlus /> Signup
          </Link>
        </div>
      </div>

      {/* Desktop/Tablet Top Bar (hidden on mobile) */}
      {headerData && (
      <div className="hidden md:block bg-[#f1f8ff] py-5">
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Contact Info */}
         <div className="hidden md:flex items-center space-x-6 text-[#6c757d] text-[18px] ml-28">
             <span className="flex items-center gap-2 ">
               <FaMapMarkerAlt className="text-[#FEA116]" />
               {headerData.address}
             </span>
             <span className="flex items-center gap-2">
               <FaPhone className="text-[#FEA116]" />
               {headerData.phone}
             </span>
           </div>

          {/* Login/Signup + Social */}
          <div className="flex items-center gap-9">
            <ul className="flex items-center text-[17px] gap-5 text-[#6c757d]">
              <li>
                <Link
                  to="/login" 
                  className="flex items-center gap-1 hover:text-[#FEA116] transition"
                >
                  <FaSignInAlt /> Login
                </Link>
              </li>
              <li>
                <Link 
                  to="/signup" 
                  className="flex items-center gap-1 hover:text-[#FEA116] transition"
                >
                  <FaUserPlus /> Signup
                </Link>
              </li>
            </ul>

            {/* Social Icons */}
            <ul className="flex items-center gap-4 text-[18px] text-[#6c757d]">
              {/* <li><Link to={headerData?.facebook}><FaFacebookF className="hover:text-[#FEA116]" /></Link></li>
              <li><Link to={headerData?.instagram}><FaGoogle className="hover:text-[#FEA116]" /></Link></li>
              <li><Link to={headerData?.twitter}><FaInstagram className="hover:text-[#FEA116]" /></Link></li>
              <li><Link to={headerData?.updated_at}><FaTwitter className="hover:text-[#FEA116]" /></Link></li> */}
         <li>
        <a href={headerData?.facebook} target="_blank" rel="noopener noreferrer">
        <FaFacebookF className="hover:text-[#FEA116]" />
        </a>
     </li>

     <li>
      <a href={headerData?.instagram} target="_blank" rel="noopener noreferrer">
      <FaInstagram className="hover:text-[#FEA116]" />
      </a>
     </li>

  <li>
    <a href={headerData?.twitter} target="_blank" rel="noopener noreferrer">
      <FaTwitter className="hover:text-[#FEA116]" />
    </a>
  </li>

            </ul>
          </div>
        </div>
      </div>
      )}
    </div>
  );
};

export default Header;
