// import React from "react";
// import { FaFacebookF, FaGoogle, FaInstagram, FaTwitter } from "react-icons/fa";
// import { FaAngleDoubleRight } from "react-icons/fa";
// import { Link } from "react-router-dom";

// const Footer = () => {
//   return (
//     <footer className="bg-[#0F172B] text-[#aeb7ca] pt-20 pb-8">
//       <div className="container mx-auto px-4">
//         {/* Footer Top */}
//         <div className="flex flex-wrap -mx-4 mb-10">
//           {/* Logo & Description */}
//           <div className="w-full md:w-1/2 lg:w-1/3 px-4 pt-1   mb-8 md:mb-0">
//             <div>
//               <div className="-mt-4 pl-6">
//                 <img
//                   src="https://php82.kreativdev.com/hotelia/demo/assets/img/1624260797.png"
//                   alt="footer logo"
//                   className="w-52 py-5"
//                 />
//               </div>
//               <p className="text-[#aeb7ca] pt-4 pl-4 mx-3">
//                 Lorem Ipsum is simply dummy text of the printing and
//                 typesetting industry. Lorem Ipsum has been the industry
//               </p>
//               {/* <ul className="flex gap-4 pt-9 pl-5 text-white">
//                 <li>
//                   <a href="https://www.facebook.com" className="hover:text-[#FEA116]">
//                     <FaFacebookF />
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://www.google.com" className="hover:text-[#FEA116]">
//                     <FaGoogle />
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://www.instagram.com" className="hover:text-[#FEA116]">
//                     <FaInstagram />
//                   </a>
//                 </li>
//                 <li>
//                   <a href="https://www.twitter.com" className="hover:text-[#FEA116]">
//                     <FaTwitter />
//                   </a>
//                 </li>
//               </ul> */}
//               <ul className="flex gap-4 pt-9 pl-7 text-white">
//           <li>
//          <a
//          href="#"
//          className="w-10 h-10 rounded-full border border-[#3c62ad] text-[#42619e] flex items-center justify-center hover:bg-[#FEA116] transition-colors duration-300"
//        >
//         <FaFacebookF />
//        </a>
//        </li>

//         <li>
//         <a
//         href="#"
//         className="w-10 h-10 rounded-full border border-[#3c62ad] text-[#42619e] flex items-center justify-center hover:bg-[#FEA116] transition-colors duration-300"
//         >
//       <FaGoogle />
//        </a>
//      </li>

//        <li>
//        <a
//       href="#"
//       className="w-10 h-10 rounded-full border border-[#3c62ad] text-[#42619e] flex items-center justify-center hover:bg-[#FEA116] transition-colors duration-300"
//       >
//       <FaInstagram />
//        </a>
//      </li>

//        <li>
//        <a
//       href="#"
//       className="w-10 h-10 rounded-full border border-[#3c62ad] text-[#42619e] flex items-center justify-center hover:bg-[#FEA116] transition-colors duration-300"
//       >
//         <FaTwitter />
//      </a>
//      </li>
//              </ul>

//             </div>
//           </div>

//           {/* Quick Links */}
//           <div className="w-full md:w-1/2 lg:w-1/3 px-4 -ml-5 mb-8 md:mb-0">
//             <h4 className="text-white font-extrabold text-3xl mb-4 pl-5">Quick Links</h4>
//             <ul className=" grid grid-cols-2 gap-2 space-y-1 pt-5 pl-6">
//               <li>
//                 <Link to="/about-us" className="hover:text-[#FEA116]">
//                   About Us
//                 </Link>
//               </li>
             
//               <li>
//              <Link
//              to="/faqs"
//               className="hover:text-[#FEA116]"
//              >
//             FAQs
//           </Link>
//            </li>
//                <li>
//                 <Link to="/Gallery" className="hover:text-[#FEA116]">
//                   Gallery
//                 </Link>
//               </li>
             
//                <li>
//           <Link
//             to="/terms-and-conditions"
//             className="hover:text-[#FEA116]"
//           >
//             Terms & Conditions
//           </Link>
//         </li>
//               <li>
//                 <Link to="/contact" className="hover:text-[#FEA116]">
//                   Contact Us
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/services" className="hover:text-[#FEA116]">
//                   Services
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Recent Blogs */}
//           <div className="w-full lg:w-1/3 px-4">
//             <h4 className="text-white font-extrabold text-3xl mb-4">Recent Blogs</h4>
//             {/* <ul className="space-y-4">
//               <li>
//                 <h6>
//                   <a
//                     href="https://php82.kreativdev.com/hotelia/demo/blog_details/16/top-10-things-to-do-in-melbourne-with-kids"
//                     className="hover:text-[#FEA116]"
//                   >
//                   <FaAngleDoubleRight />Top 10 Things to Do in Melbourne <br /> With Ki...
//                   </a>
//                 </h6>
//                 <span className="text-[#aeb7ca] text-sm">June 14, 2021</span>
//               </li>
//               <li>
//                 <h6>
//                   <a
//                     href="https://php82.kreativdev.com/hotelia/demo/blog_details/15/unique-travel-ideas-that-don%E2%80%99t-involve-a-hotel"
//                     className="hover:text-[#FEA116]"
//                   >
//                   <FaAngleDoubleRight /> Unique Travel Ideas That Don’t <br />Involve a...
//                   </a>
//                 </h6>
//                 <span className="text-[#aeb7ca] text-sm">June 14, 2021</span>
//               </li>
//               <li>
//                 <h6>
//                   <a
//                     href="https://php82.kreativdev.com/hotelia/demo/blog_details/14/the-best-beaches-in-the-philippines"
//                     className="hover:text-[#FEA116]"
//                   >
//                   <FaAngleDoubleRight /> The Best Beaches in the Philippines
//                   </a>
//                 </h6>
//                 <span className="text-[#aeb7ca] text-sm">June 14, 2021</span>
//               </li>
//             </ul> */}
//               <ul className="space-y-4">
//             <li className="flex flex-col">
//            <a
//            href="https://php82.kreativdev.com/hotelia/demo/blog_details/16/top-10-things-to-do-in-melbourne-with-kids"
//           className="flex items-start gap-2 group"
//           >
//           <FaAngleDoubleRight className="mt-1 text-[#FEA116]  transition-colors duration-200" />
//           <span className="group-hover:text-[#FEA116] font-bold text-lg">
//            Top 10 Things to Do in Melbourne <br /> With Ki...
//         </span>
//        </a>
//         <span className="text-[#aeb7ca] text-lg mt-2 pl-7">June 14, 2021</span>
//       </li>

//         <li className="flex flex-col">
//        <a
//       href="https://php82.kreativdev.com/hotelia/demo/blog_details/15/unique-travel-ideas-that-don%E2%80%99t-involve-a-hotel"
//       className="flex items-start gap-2 group"
//       >
//        <FaAngleDoubleRight className="mt-1 text-[#FEA116]  transition-colors duration-200" />
//          <span className="group-hover:text-[#FEA116] font-bold text-lg">
//         Unique Travel Ideas That Don’t <br /> Involve a...
//       </span>
//         </a>
//       <span className="text-[#aeb7ca] text-lg mt-2 pl-7">June 14, 2021</span>
//      </li>

//     <li className="flex flex-col">
//       <a
//       href="https://php82.kreativdev.com/hotelia/demo/blog_details/14/the-best-beaches-in-the-philippines"
//       className="flex items-start gap-2 group"
//       >
//        <FaAngleDoubleRight className="mt-1 text-[#FEA116]  transition-colors duration-200" />
//         <span className="group-hover:text-[#FEA116] font-bold text-lg">
//          The Best Beaches in the Philippines
//        </span>
//      </a>
//       <span className="text-[#aeb7ca] text-lg mt-2 pl-7">June 14, 2021</span>
//        </li>
//              </ul>

//           </div>
//         </div>

//         {/* Footer Bottom */}
//          <div className="border-t border-gray-700 pt-6">
//           <p className="text-center text-[#aeb7ca] text-sm">
//             Copyright ©2023. All Rights Reserved.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
// import React from "react";
// import { FaFacebookF, FaGoogle, FaInstagram, FaTwitter } from "react-icons/fa";
// import { FaAngleDoubleRight } from "react-icons/fa";
// import { Link } from "react-router-dom";

// const Footer = () => {
//   return (
//     <footer className="bg-[#0F172B] text-[#aeb7ca] p-6   sm:pt-20 md:pt-24 pb-8">
//       <div className="container mx-auto px-4">
//         {/* Footer Top */}
//         <div className="flex flex-wrap -mx-4 mb-10">
//           {/* Logo & Description */}
//           <div className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-8 sm:mb-0">
//             <div className="-mt-4">
//               <img
//                 src="https://php82.kreativdev.com/hotelia/demo/assets/img/1624260797.png"
//                 alt="footer logo"
//                 className="w-40 sm:w-44 md:w-52 py-5"
//               />
//             </div>
//             <p className="text-[#aeb7ca] pt-4 text-sm sm:text-base">
//               Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry
//             </p>
//             {/* Social Icons */}
//             <ul className="flex gap-3 sm:gap-4 pt-6">
//               {[FaFacebookF, FaGoogle, FaInstagram, FaTwitter].map((Icon, idx) => (
//                 <li key={idx}>
//                   <a
//                     href="#"
//                     className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#3c62ad] text-[#42619e] flex items-center justify-center hover:bg-[#FEA116] transition-colors duration-300"
//                   >
//                     <Icon />
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Quick Links */}
//           <div className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-8 sm:mb-0">
//             <h4 className="text-white font-extrabold text-xl sm:text-3xl md:text-3xl mb-4">Quick Links</h4>
//             <ul className="grid grid-cols-2 gap-2 sm:gap-4 space-y-1 sm:space-y-2 pt-2">
//               <li>
//                 <Link to="/about-us" className="hover:text-[#FEA116] text-sm sm:text-base">About Us</Link>
//               </li>
//               <li>
//                 <Link to="/faqs" className="hover:text-[#FEA116] text-sm sm:text-base">FAQs</Link>
//               </li>
//               <li>
//                 <Link to="/Gallery" className="hover:text-[#FEA116] text-sm sm:text-base">Gallery</Link>
//               </li>
//               <li>
//                 <Link to="/terms-and-conditions" className="hover:text-[#FEA116] text-sm sm:text-base">Terms & Conditions</Link>
//               </li>
//               <li>
//                 <Link to="/contact" className="hover:text-[#FEA116] text-sm sm:text-base">Contact Us</Link>
//               </li>
//               <li>
//                 <Link to="/services" className="hover:text-[#FEA116] text-sm sm:text-base">Services</Link>
//               </li>
//             </ul>
//           </div>

//           {/* Recent Blogs */}
//           <div className="w-full lg:w-1/3 px-4">
//             <h4 className="text-white font-extrabold text-xl sm:text-3xl md:text-3xl mb-4">Recent Blogs</h4>
//             <ul className="space-y-4">
//               {[
//                 { url: "https://php82.kreativdev.com/hotelia/demo/blog_details/16/top-10-things-to-do-in-melbourne-with-kids", title: "Top 10 Things to Do in Melbourne With Kids", date: "June 14, 2021" },
//                 { url: "https://php82.kreativdev.com/hotelia/demo/blog_details/15/unique-travel-ideas-that-don%E2%80%99t-involve-a-hotel", title: "Unique Travel Ideas That Don’t Involve a Hotel", date: "June 14, 2021" },
//                 { url: "https://php82.kreativdev.com/hotelia/demo/blog_details/14/the-best-beaches-in-the-philippines", title: "The Best Beaches in the Philippines", date: "June 14, 2021" },
//               ].map((blog, idx) => (
//                 <li key={idx} className="flex flex-col">
//                   <a href={blog.url} className="flex items-start gap-2 group">
//                     <FaAngleDoubleRight className="mt-1 text-[#FEA116] transition-colors duration-200" />
//                     <span className="group-hover:text-[#FEA116] font-bold text-sm sm:text-base">
//                       {blog.title}
//                     </span>
//                   </a>
//                   <span className="text-[#aeb7ca] text-xs sm:text-sm mt-1 pl-7">{blog.date}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* Footer Bottom */}
//         <div className="border-t border-gray-700 pt-4 sm:pt-6">
//           <p className="text-center text-[#aeb7ca] text-xs sm:text-sm">
//             Copyright ©2023. All Rights Reserved.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;














import React, { useState, useEffect } from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaAngleDoubleRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const [footerData, setFooterData] = useState(null);

  useEffect(() => {
    fetch("https://hms.itscripto.com/api/footer")
      .then((res) => res.json())
      .then((result) => {
        setFooterData(result.data);
        console.log("FOOTER API DATA:", result.data);
      })
      .catch((err) => console.log("API ERROR:", err));
  }, []);

  return (
    <footer className="bg-[#0F172B] text-[#aeb7ca] p-6 sm:pt-20 md:pt-24 pb-8">
      {footerData && (
        <div className="container mx-auto px-4">

          {/* Top Section */}
          <div className="flex flex-wrap -mx-4 mb-10">

            {/* Logo + Description */}
            <div className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-8 sm:mb-0">
              <img
                src={`https://hms.itscripto.com/${footerData.logo}`}
                alt="footer logo"
                className="w-40 sm:w-44 md:w-52 py-5"
              />

              <p className="text-[#aeb7ca] pt-4 text-sm sm:text-base">
                {footerData.description}
              </p>

              {/* Social Icons */}
              <ul className="flex gap-3 sm:gap-4 pt-6">
                {footerData.facebook && (
                  <li>
                    <a
                      href={footerData.facebook}
                      target="_blank"
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#3c62ad] text-[#42619e] flex items-center justify-center hover:bg-[#FEA116]"
                    >
                      <FaFacebookF />
                    </a>
                  </li>
                )}
                {footerData.instagram && (
                  <li>
                    <a
                      href={footerData.instagram}
                      target="_blank"
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#3c62ad] text-[#42619e] flex items-center justify-center hover:bg-[#FEA116]"
                    >
                      <FaInstagram />
                    </a>
                  </li>
                )}
                {footerData.twitter && (
                  <li>
                    <a
                      href={footerData.twitter}
                      target="_blank"
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#3c62ad] text-[#42619e] flex items-center justify-center hover:bg-[#FEA116]"
                    >
                      <FaTwitter />
                    </a>
                  </li>
                )}
                {footerData.linkedin && (
                  <li>
                    <a
                      href={footerData.linkedin}
                      target="_blank"
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#3c62ad] text-[#42619e] flex items-center justify-center hover:bg-[#FEA116]"
                    >
                      <FaLinkedin />
                    </a>
                  </li>
                )}
                {footerData.youtube && (
                  <li>
                    <a
                      href={footerData.youtube}
                      target="_blank"
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#3c62ad] text-[#42619e] flex items-center justify-center hover:bg-[#FEA116]"
                    >
                      <FaYoutube />
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* Quick Links */}
            <div className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-8 sm:mb-0">
              <h4 className="text-white font-extrabold text-xl sm:text-3xl mb-4">Quick Links</h4>

              <ul className="grid grid-cols-2 gap-2 sm:gap-4 pt-2">
                <li><Link to="/about-us" className="hover:text-[#FEA116] text-sm">About Us</Link></li>
                <li><Link to="/faqs" className="hover:text-[#FEA116] text-sm">FAQs</Link></li>
                <li><Link to="/gallery" className="hover:text-[#FEA116] text-sm">Gallery</Link></li>
                <li><Link to="/terms-and-conditions" className="hover:text-[#FEA116] text-sm">Terms & Conditions</Link></li>
                <li><Link to="/contact" className="hover:text-[#FEA116] text-sm">Contact Us</Link></li>
                <li><Link to="/services" className="hover:text-[#FEA116] text-sm">Services</Link></li>
              </ul>
            </div>

            {/* Recent Blogs — STATIC ADDED */}
            <div className="w-full lg:w-1/3 px-4">
              <h4 className="text-white font-extrabold text-xl sm:text-3xl mb-4">Recent Blogs</h4>

              <ul className="space-y-4">

                {[
                  {
                    url: "https://php82.kreativdev.com/hotelia/demo/blog_details/16/top-10-things-to-do-in-melbourne-with-kids",
                    title: "Top 10 Things to Do in Melbourne With Kids",
                    date: "June 14, 2021"
                  },
                  {
                    url: "https://php82.kreativdev.com/hotelia/demo/blog_details/15/unique-travel-ideas-that-don%E2%80%99t-involve-a-hotel",
                    title: "Unique Travel Ideas That Don’t Involve a Hotel",
                    date: "June 14, 2021"
                  },
                  {
                    url: "https://php82.kreativdev.com/hotelia/demo/blog_details/14/the-best-beaches-in-the-philippines",
                    title: "The Best Beaches in the Philippines",
                    date: "June 14, 2021"
                  }
                ].map((blog, idx) => (
                  <li key={idx} className="flex flex-col">
                    <a href={blog.url} className="flex items-start gap-2 group">
                      <FaAngleDoubleRight className="mt-1 text-[#FEA116]" />
                      <span className="group-hover:text-[#FEA116] font-bold text-sm">
                        {blog.title}
                      </span>
                    </a>
                    <span className="text-[#aeb7ca] text-xs mt-1 pl-6">{blog.date}</span>
                  </li>
                ))}

              </ul>
            </div>

          </div>

          {/* Footer Bottom */}
          <div className="border-t border-gray-700 pt-4">
            <p className="text-center text-[#aeb7ca] text-xs sm:text-sm">
              {footerData.copyright}
            </p>
          </div>

        </div>
      )}
    </footer>
  );
};

export default Footer;
