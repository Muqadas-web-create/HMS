//  import React from "react";
// import { FaCommentDollar, FaUsers } from "react-icons/fa";

// const packages = [
//   {
//     id: 15,
//     title: "USA - Western Wonders (Cosmos)",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623598494.jpg",
//     price: "$120.00 (FIXED)",
//     days: "3",
//     persons: "5",
//     link: "#",
//   },
//   {
//     id: 16,
//     title: "Grand Bargain Tour Of USA (Holiday Saving Account)",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623598923.jpg",
//     price: "$40.00 (PER-PERSON)",
//     days: "1",
//     persons: "6",
//     link: "#",
//   },
//   {
//     id: 17,
//     title: "Customizable - Las Vegas - A La Carte",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623599177.jpg",
//     price: "NEGOTIABLE",
//     days: "3",
//     persons: "7",
//     link: "#",
//   },
//   {
//     id: 18,
//     title: "Orlando - Ala Carte",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623599575.jpg",
//     price: "$180.00 (FIXED)",
//     days: "5",
//     persons: "5",
//     link: "#",
//   },
//   {
//     id: 19,
//     title: "Miami - A La Carte",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623600032.jpg",
//     price: "$30.00 (PER-PERSON)",
//     days: "1",
//     persons: "3",
//     link: "#",
//   },
//   {
//     id: 20,
//     title: "San Francisco - A La Carte",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623602478.jpg",
//     price: "$20.00 (PER-PERSON)",
//     days: "6",
//     persons: "4",
//     link: "#",
//   },
// ];

// function PackageSection() {
//   return (
//     <div>
//     <section className="py-[130px]">
//       <div className="container mx-auto px-4">
//         {/* Title */}
//         <div className="text-center mb-20">
//           <span className="text-[#FEA116]  tracking-wider text-xl font-extrabold">
//             Featured Tour Packages
//           </span>
//           <h1 className="lg:text-5xl md:text-4xl text-[#0F172B] font-extrabold mt-3">
//             Take a Look at Our <br /> Awesome Packages
//           </h1>
//         </div>

//         {/* Packages Grid */}
//       <div className="grid md:grid-cols-2 gap-6 ml-16">
//      {packages.map((pkg) => (
//     <div
//       key={pkg.id}
//       className="flex items-center  rounded-lg overflow-hidden bg-[#f8f8f8] w-5/6"
//     >
//       {/* LEFT — Small Image */}
//       <a href={pkg.link} className="w-32 h-28 flex-shrink-0">
//         <img
//           src={pkg.img}
//           alt={pkg.title}
//           className="w-full h-full pl-4 object-cover"
//         />
//       </a>

//       {/* RIGHT — Info */}
//       <div className="p-4 flex-1  ">
//         <h3 className="text-lg font-extrabold mb-2  text-[#0F172B] hover:text-[#FEA116] leading-tight">
//           <a href={pkg.link}>{pkg.title}</a>
//         </h3>

//         <ul className="text-[15px] space-y-1 text-[#666565] ">
//           <li className="flex items-center gap-2">
//             <FaCommentDollar className="text-[#FEA116]" />
//             <span><strong>Package Price:</strong> {pkg.price}</span>
//           </li>

//           <li className="flex items-center gap-2">
//             <FaUsers className="text-[#FEA116]" />
//             <span><strong>Number of Days:</strong> {pkg.days}</span>
//           </li>

//           <li className="flex items-center gap-2">
//             <FaUsers className="text-[#FEA116]" />
//             <span><strong> Maximum Persons:</strong> {pkg.persons}</span>
//           </li>
//         </ul>
//       </div>
//     </div>
//   ))}
//     </div>

//       </div>
//     </section>

//     </div>
//   )
// }

// export default PackageSection


import React from "react";
import { FaCommentDollar, FaUsers } from "react-icons/fa";

const packages = [
  {
    id: 15,
    title: "USA - Western Wonders (Cosmos)",
    img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623598494.jpg",
    price: "$120.00 (FIXED)",
    days: "3",
    persons: "5",
    link: "#",
  },
  {
    id: 16,
    title: "Grand Bargain Tour Of USA (Holiday Saving Account)",
    img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623598923.jpg",
    price: "$40.00 (PER-PERSON)",
    days: "1",
    persons: "6",
    link: "#",
  },
  {
    id: 17,
    title: "Customizable - Las Vegas - A La Carte",
    img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623599177.jpg",
    price: "NEGOTIABLE",
    days: "3",
    persons: "7",
    link: "#",
  },
  {
    id: 18,
    title: "Orlando - Ala Carte",
    img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623599575.jpg",
    price: "$180.00 (FIXED)",
    days: "5",
    persons: "5",
    link: "#",
  },
  {
    id: 19,
    title: "Miami - A La Carte",
    img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623600032.jpg",
    price: "$30.00 (PER-PERSON)",
    days: "1",
    persons: "3",
    link: "#",
  },
  {
    id: 20,
    title: "San Francisco - A La Carte",
    img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623602478.jpg",
    price: "$20.00 (PER-PERSON)",
    days: "6",
    persons: "4",
    link: "#",
  },
];

function PackageSection() {
  return (
    // <section className="py-24 bg-white">
    //   <div className="flex container md:justify-center mx-auto px-4">

    //     {/* Title */}
    //     <div className="text-center mb-16">
    //       <span className="text-[#FEA116] tracking-wider text-xl font-extrabold">
    //         Featured Tour Packages
    //       </span>
    //       <h1 className="lg:text-5xl md:text-4xl text-3xl text-[#0F172B] font-extrabold mt-3 leading-snug">
    //         Take a Look at Our <br /> Awesome Packages
    //       </h1>
    //     </div>

    //     {/* Responsive Grid */}
    //     <div className="
    //       grid 
    //       grid-cols-1 
    //       sm:grid-cols-1 
    //       md:grid-cols-2 
    //       lg:grid-cols-2 
    //       gap-6
    //     ">
    //       {packages.map((pkg) => (
    //         <div
    //           key={pkg.id}
    //           className="
    //             flex 
    //             items-center 
    //             rounded-lg 
    //             overflow-hidden 
    //             bg-[#f8f8f8] 
    //             w-full
    //             sm:flex-row
    //             flex-row
    //           "
    //         >
    //           {/* LEFT — Image */}
    //           <a href={pkg.link} className="w-32 h-28 flex-shrink-0">
    //             <img
    //               src={pkg.img}
    //               alt={pkg.title}
    //               className="w-full h-full object-cover"
    //             />
    //           </a>

    //           {/* RIGHT — Info */}
    //           <div className="p-4 flex-1">
    //             <h3 className="text-lg font-extrabold mb-2 text-[#0F172B] hover:text-[#FEA116] leading-tight">
    //               <a href={pkg.link}>{pkg.title}</a>
    //             </h3>

    //             <ul className="text-[15px] space-y-1 text-[#666565]">
    //               <li className="flex items-center gap-2">
    //                 <FaCommentDollar className="text-[#FEA116]" />
    //                 <span><strong>Package Price:</strong> {pkg.price}</span>
    //               </li>

    //               <li className="flex items-center gap-2">
    //                 <FaUsers className="text-[#FEA116]" />
    //                 <span><strong>Number of Days:</strong> {pkg.days}</span>
    //               </li>

    //               <li className="flex items-center gap-2">
    //                 <FaUsers className="text-[#FEA116]" />
    //                 <span><strong>Maximum Persons:</strong> {pkg.persons}</span>
    //               </li>
    //             </ul>
    //           </div>
    //         </div>
    //       ))}
    //     </div>

    //   </div>
    // </section>
    <section className="py-24 bg-white">
  <div className="container mx-auto px-4">

    {/* Title */}
    <div className="text-center mb-16">
      <span className="text-[#FEA116] tracking-wider text-xl font-extrabold">
        Featured Tour Packages
      </span>
      <h1 className="text-3xl md:text-4xl lg:text-5xl text-[#0F172B] font-extrabold mt-3 leading-snug">
        Take a Look at Our <br /> Awesome Packages
      </h1>
    </div>

    {/* Responsive Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 justify-items-center">
      {packages.map((pkg) => (
        <div
          key={pkg.id}
          className="flex items-center rounded-lg overflow-hidden bg-[#f8f8f8] w-full sm:flex-row"
        >
          {/* LEFT — Image */}
          <a href={pkg.link} className="w-32 h-28 flex-shrink-0">
            <img
              src={pkg.img}
              alt={pkg.title}
              className="w-full h-full object-cover"
            />
          </a>

          {/* RIGHT — Info */}
          <div className="p-4 flex-1">
            <h3 className="text-lg font-extrabold mb-2 text-[#0F172B] hover:text-[#FEA116] leading-tight text-center md:text-left">
              <a href={pkg.link}>{pkg.title}</a>
            </h3>

            <ul className="text-[15px] space-y-1 text-[#666565] text-center md:text-left">
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <FaCommentDollar className="text-[#FEA116]" />
                <span><strong>Package Price:</strong> {pkg.price}</span>
              </li>

              <li className="flex items-center gap-2 justify-center md:justify-start">
                <FaUsers className="text-[#FEA116]" />
                <span><strong>Number of Days:</strong> {pkg.days}</span>
              </li>

              <li className="flex items-center gap-2 justify-center md:justify-start">
                <FaUsers className="text-[#FEA116]" />
                <span><strong>Maximum Persons:</strong> {pkg.persons}</span>
              </li>
            </ul>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

  );
}

export default PackageSection;
