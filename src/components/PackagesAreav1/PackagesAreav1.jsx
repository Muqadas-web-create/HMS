// import React, { useState } from "react";
// import { FaCommentDollar, FaCalendarAlt, FaUsers } from "react-icons/fa";
// import { Range } from "react-range";
// import { FaAngleDoubleRight } from "react-icons/fa";

// const packagesData = [
//   {
//     id: 1,
//     title: "Fascinating Northeast with Kalimpong - Land Only",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623603327.jpg",
//     price: "$200.00 (FIXED)",
//     days: 7,
//     persons: 5,
//     link: "#",
//   },
//   {
//     id: 2,
//     title: "Los Angeles - A La Carte",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623602860.jpg",
//     price: "$40.00 (PER-PERSON)",
//     days: 1,
//     persons: 2,
//     link: "#",
//   },
//   {
//     id: 3,
//     title: "Washington - A La Carte",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623603874.jpg",
//     price: "NEGOTIABLE",
//     days: 10,
//     persons: 8,
//     link: "#",
//   },
//   {
//     id: 4,
//     title: "San Francisco - A La Carte",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623602478.jpg",
//     price: "$20.00 (PER-PERSON)",
//     days: 6,
//     persons: 4,
//     link: "#",
//   },
//   {
//     id: 5,
//     title: "Miami - A La Carte",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623600032.jpg",
//     price: "$30.00 (PER-PERSON)",
//     days: 1,
//     persons: 3,
//     link: "#",
//   },
//   {
//     id: 6,
//     title: "Orlando - Ala Carte",
//     img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623599575.jpg",
//     price: "$180.00 (FIXED)",
//     days: 5,
//     persons: 5,
//     link: "#",
//   },
// ];

// const PackagesSection = () => {
//   const [values, setValues] = useState([0, 1000]); // Price range
//   const [search, setSearch] = useState("");
//   const [daysFilter, setDaysFilter] = useState("");
//   const [personsFilter, setPersonsFilter] = useState("");
//   const [sortType, setSortType] = useState("");

//   const filteredPackages = packagesData
//     .filter((pkg) => {
//       return (
//         pkg.title.toLowerCase().includes(search.toLowerCase()) &&
//         (daysFilter === "" || pkg.days <= Number(daysFilter)) &&
//         (personsFilter === "" || pkg.persons >= Number(personsFilter))
//       );
//     })
//     .sort((a, b) => {
//       if (sortType === "days-asc") return a.days - b.days;
//       if (sortType === "days-desc") return b.days - a.days;
//       if (sortType === "persons-asc") return a.persons - b.persons;
//       if (sortType === "persons-desc") return b.persons - a.persons;
//       if (sortType === "price-asc") return parseFloat(a.price.replace(/[^0-9.]/g, "")) - parseFloat(b.price.replace(/[^0-9.]/g, ""));
//       if (sortType === "price-desc") return parseFloat(b.price.replace(/[^0-9.]/g, "")) - parseFloat(a.price.replace(/[^0-9.]/g, ""));
//       return 0;
//     });

//   return (
//     <section className="py-20 bg-white">
//       <div className="container mx-auto px-4">
//         <div className="flex flex-col lg:flex-row gap-8">
//           {/* Sidebar */}
//           <div className="w-full lg:w-1/4 space-y-6">
//             <div>
//           <h4 className="font-bold mb-4 inline-block  text-2xl relative
//              before:content-[''] before:absolute before:left-0 before:bottom-[-6px]
//              before:w-1/5 before:h-[4px] before:bg-[#FEA116]
//              after:content-[''] after:absolute after:right-0 after:bottom-[-6px]
//              after:w-2/3 after:h-[4px] after:bg-[#FEA116]
//           ">
//           Categories
//           </h4>


//               <ul className="space-y-1">
//               <li>
//          <button className="flex items-center gap-2 text-[#FEA116] hover:text-orange-500">
//           <FaAngleDoubleRight /> All
//           </button>
//            </li>

//   <li>
//     <button className="flex items-center gap-2 text-gray-700 hover:text-orange-500">
//       <FaAngleDoubleRight /> Holiday
//     </button>
//   </li>

//   <li>
//     <button className="flex items-center gap-2 text-gray-700 hover:text-orange-500">
//       <FaAngleDoubleRight /> Mountains & Hills
//     </button>
//   </li>

//   <li>
//     <button className="flex items-center gap-2 text-gray-700 hover:text-orange-500">
//       <FaAngleDoubleRight /> Vacation
//     </button>
//   </li>
//             </ul>

//             </div>

//             <div>
//              <h4 className="font-bold mb-4 inline-block  text-2xl relative
//              before:content-[''] before:absolute before:left-0 before:bottom-[-6px]
//              before:w-1/5 before:h-[4px] before:bg-[#FEA116]
//              after:content-[''] after:absolute after:right-0 after:bottom-[-6px]
//              after:w-2/3 after:h-[4px] after:bg-[#FEA116]
//           ">
//           Search here
//           </h4>
//               <input
//                 type="text"
//                 placeholder="Search by package name"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="w-full p-2 border border-gray-300 rounded"
//               />
//             </div>

//             <div>
//             <h4 className="font-bold mb-4 inline-block text-2xl relative
//              before:content-[''] before:absolute before:left-0 before:bottom-[-6px]
//              before:w-1/5 before:h-[4px] before:bg-[#FEA116]
//              after:content-[''] after:absolute after:right-0 after:bottom-[-6px]
//              after:w-2/3 after:h-[4px] after:bg-[#FEA116]
//           ">
//             Days
//           </h4>
//               <select
//                 className="w-full p-2 border border-gray-300 rounded"
//                 value={daysFilter}
//                 onChange={(e) => setDaysFilter(e.target.value)}
//               >
//                 <option value="">All</option>
//                 {[...Array(10)].map((_, i) => (
//                   <option key={i + 1} value={i + 1}>Up to {i + 1} Day{ i > 0 ? "s" : "" }</option>
//                 ))}
//               </select>
//             </div>

//             <div>
//              <h4 className="font-bold mb-4 inline-block text-2xl relative
//              before:content-[''] before:absolute before:left-0 before:bottom-[-6px]
//              before:w-1/5 before:h-[4px] before:bg-[#FEA116]
//              after:content-[''] after:absolute after:right-0 after:bottom-[-6px]
//              after:w-2/3 after:h-[4px] after:bg-[#FEA116]
//           ">
//           Persons
//           </h4>
//               <select
//                 className="w-full p-2 border border-gray-300 rounded"
//                 value={personsFilter}
//                 onChange={(e) => setPersonsFilter(e.target.value)}
//               >
//                 <option value="">All</option>
//                 {[...Array(8)].map((_, i) => (
//                   <option key={i + 1} value={i + 1}>{i + 1} Person{ i > 0 ? "s" : "" } & More</option>
//                 ))}
//               </select>
//             </div>

//             <div>
//             <h4 className="font-bold mb-4 inline-block text-2xl relative
//              before:content-[''] before:absolute before:left-0 before:bottom-[-6px]
//              before:w-1/5 before:h-[4px] before:bg-[#FEA116]
//              after:content-[''] after:absolute after:right-0 after:bottom-[-6px]
//              after:w-2/3 after:h-[4px] after:bg-[#FEA116]
//           ">
//             Sort by
//           </h4>
//               <select
//                 className="w-full p-2 border border-gray-300 rounded"
//                 value={sortType}
//                 onChange={(e) => setSortType(e.target.value)}
//               >
//                 <option value="">Default</option>
//                 <option value="days-asc">Number of Days: Ascending</option>
//                 <option value="days-desc">Number of Days: Descending</option>
//                 <option value="persons-asc">Maximum Persons: Ascending</option>
//                 <option value="persons-desc">Maximum Persons: Descending</option>
//                 <option value="price-asc">Price: Ascending</option>
//                 <option value="price-desc">Price: Descending</option>
//               </select>
//             </div>

//             <div>
//            <h4 className="font-bold mb-4 inline-block text-2xl relative
//              before:content-[''] before:absolute before:left-0 before:bottom-[-6px]
//              before:w-1/5 before:h-[4px] before:bg-[#FEA116]
//              after:content-[''] after:absolute after:right-0 after:bottom-[-6px]
//              after:w-2/3 after:h-[4px] after:bg-[#FEA116]
//           ">
//           Filter By Price
//           </h4>
//               <Range
//                 step={10}
//                 min={0}
//                 max={1000}
//                 values={values}
//                 onChange={(vals) => setValues(vals)}
//                 renderTrack={({ props, children }) => (
//                   <div {...props} className="w-full h-2 bg-gray-300 rounded relative">
//                     <div
//                       className="absolute h-2 bg-yellow-500 rounded"
//                       style={{
//                         left: `${(values[0] / 1000) * 100}%`,
//                         width: `${((values[1] - values[0]) / 1000) * 100}%`,
//                       }}
//                     />
//                     {children}
//                   </div>
//                 )}
//                 renderThumb={({ props }) => (
//                   <div {...props} className="h-5 w-5 bg-yellow-500 rounded-full shadow-lg" />
//                 )}
//               />
//               <p className="mt-2 text-gray-700">Price: ${values[0]} - ${values[1]}</p>
//             </div>
//           </div>

//           {/* Packages Grid */}
//           <div className="w-full lg:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-6">
//             {filteredPackages.map((pkg) => (
//               <div key={pkg.id} className="bg-[#f8f9fa] rounded shadow overflow-hidden">
//                 <a href={pkg.link}>
//                   <img src={pkg.img} alt={pkg.title} className="w-full h-48 object-cover" />
//                 </a>
//                 <div className="p-4">
//                   <h3 className="font-semibold text-lg mb-2">{pkg.title}</h3>
//                   <ul className="text-gray-600 space-y-1">
//                     <li className="flex items-center gap-2">
//                       <FaCommentDollar className=" text-[#FEA116]" /> <span><strong>Package Price:</strong> {pkg.price}</span>
//                     </li>
//                     <li className="flex items-center gap-2">
//                       <FaCalendarAlt className=" text-[#FEA116]" /> <span><strong>Number of Days:</strong>{pkg.days}</span>
//                     </li>
//                     <li className="flex items-center gap-2">
//                       <FaUsers className=" text-[#FEA116]"/> <span><strong>Maximum Persons:</strong> {pkg.persons}</span>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PackagesSection;

import React, { useState } from "react";
import { FaCommentDollar, FaCalendarAlt, FaUsers, FaAngleDoubleRight } from "react-icons/fa";
import { Range } from "react-range";

const packagesData = [
  { id: 1, title: "Fascinating Northeast with Kalimpong - Land Only", img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623603327.jpg", price: "$200.00 (FIXED)", days: 7, persons: 5, link: "#" },
  { id: 2, title: "Los Angeles - A La Carte", img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623602860.jpg", price: "$40.00 (PER-PERSON)", days: 1, persons: 2, link: "#" },
  { id: 3, title: "Washington - A La Carte", img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623603874.jpg", price: "NEGOTIABLE", days: 10, persons: 8, link: "#" },
  { id: 4, title: "San Francisco - A La Carte", img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623602478.jpg", price: "$20.00 (PER-PERSON)", days: 6, persons: 4, link: "#" },
  { id: 5, title: "Miami - A La Carte", img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623600032.jpg", price: "$30.00 (PER-PERSON)", days: 1, persons: 3, link: "#" },
  { id: 6, title: "Orlando - Ala Carte", img: "https://php82.kreativdev.com/hotelia/demo/assets/img/packages/1623599575.jpg", price: "$180.00 (FIXED)", days: 5, persons: 5, link: "#" },
];

const PackagesSection = () => {
  const [values, setValues] = useState([0, 1000]); 
  const [search, setSearch] = useState("");
  const [daysFilter, setDaysFilter] = useState("");
  const [personsFilter, setPersonsFilter] = useState("");
  const [sortType, setSortType] = useState("");

  const filteredPackages = packagesData
    .filter(pkg => 
      pkg.title.toLowerCase().includes(search.toLowerCase()) &&
      (daysFilter === "" || pkg.days <= Number(daysFilter)) &&
      (personsFilter === "" || pkg.persons >= Number(personsFilter))
    )
    .sort((a,b)=>{
      if(sortType==="days-asc") return a.days - b.days;
      if(sortType==="days-desc") return b.days - a.days;
      if(sortType==="persons-asc") return a.persons - b.persons;
      if(sortType==="persons-desc") return b.persons - a.persons;
      if(sortType==="price-asc") return parseFloat(a.price.replace(/[^0-9.]/g,"")) - parseFloat(b.price.replace(/[^0-9.]/g,""));
      if(sortType==="price-desc") return parseFloat(b.price.replace(/[^0-9.]/g,"")) - parseFloat(a.price.replace(/[^0-9.]/g,""));
      return 0;
    });

  return (
    <section className=" flex-1 py-10 bg-white">
  <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-8">

        {/* Sidebar */}
    <div className="w-full lg:w-1/4 space-y-6 lg:sticky lg:top-20">
          {/* Categories */}
          <div>
            <h4 className="font-bold mb-4 text-2xl relative
              before:content-[''] before:absolute before:left-0 before:bottom-[-6px] before:w-1/5 before:h-[4px] before:bg-[#FEA116]
              after:content-[''] after:absolute after:right-0 after:bottom-[-6px] after:w-2/3 after:h-[4px] after:bg-[#FEA116]
            ">Categories</h4>
            <ul className="space-y-1">
              {["All","Holiday","Mountains & Hills","Vacation"].map((cat,i)=>(
                <li key={i}>
                  <button className={`flex items-center gap-2 ${i===0?'text-[#FEA116]':'text-gray-700'} hover:text-orange-500`}>
                    <FaAngleDoubleRight /> {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Search */}
          <div>
            <h4 className="font-bold mb-4 text-2xl relative
              before:content-[''] before:absolute before:left-0 before:bottom-[-6px] before:w-1/5 before:h-[4px] before:bg-[#FEA116]
              after:content-[''] after:absolute after:right-0 after:bottom-[-6px] after:w-2/3 after:h-[4px] after:bg-[#FEA116]
            ">Search here</h4>
            <input 
              type="text" placeholder="Search by package name"
              value={search} onChange={e=>setSearch(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>

          {/* Days Filter */}
          <div>
            <h4 className="font-bold mb-4 text-2xl relative
              before:content-[''] before:absolute before:left-0 before:bottom-[-6px] before:w-1/5 before:h-[4px] before:bg-[#FEA116]
              after:content-[''] after:absolute after:right-0 after:bottom-[-6px] after:w-2/3 after:h-[4px] after:bg-[#FEA116]
            ">Days</h4>
            <select className="w-full p-2 border border-gray-300 rounded" value={daysFilter} onChange={e=>setDaysFilter(e.target.value)}>
              <option value="">All</option>
              {[...Array(10)].map((_,i)=>(<option key={i+1} value={i+1}>Up to {i+1} Day{i>0?'s':''}</option>))}
            </select>
          </div>

          {/* Persons Filter */}
          <div>
            <h4 className="font-bold mb-4 text-2xl relative
              before:content-[''] before:absolute before:left-0 before:bottom-[-6px] before:w-1/5 before:h-[4px] before:bg-[#FEA116]
              after:content-[''] after:absolute after:right-0 after:bottom-[-6px] after:w-2/3 after:h-[4px] after:bg-[#FEA116]
            ">Persons</h4>
            <select className="w-full p-2 border border-gray-300 rounded" value={personsFilter} onChange={e=>setPersonsFilter(e.target.value)}>
              <option value="">All</option>
              {[...Array(8)].map((_,i)=>(<option key={i+1} value={i+1}>{i+1} Person{i>0?'s':''} & More</option>))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <h4 className="font-bold mb-4 text-2xl relative
              before:content-[''] before:absolute before:left-0 before:bottom-[-6px] before:w-1/5 before:h-[4px] before:bg-[#FEA116]
              after:content-[''] after:absolute after:right-0 after:bottom-[-6px] after:w-2/3 after:h-[4px] after:bg-[#FEA116]
            ">Sort by</h4>
            <select className="w-full p-2 border border-gray-300 rounded" value={sortType} onChange={e=>setSortType(e.target.value)}>
              <option value="">Default</option>
              <option value="days-asc">Number of Days: Ascending</option>
              <option value="days-desc">Number of Days: Descending</option>
              <option value="persons-asc">Maximum Persons: Ascending</option>
              <option value="persons-desc">Maximum Persons: Descending</option>
              <option value="price-asc">Price: Ascending</option>
              <option value="price-desc">Price: Descending</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <h4 className="font-bold mb-4 text-2xl relative
              before:content-[''] before:absolute before:left-0 before:bottom-[-6px] before:w-1/5 before:h-[4px] before:bg-[#FEA116]
              after:content-[''] after:absolute after:right-0 after:bottom-[-6px] after:w-2/3 after:h-[4px] after:bg-[#FEA116]
            ">Filter By Price</h4>
            <Range step={10} min={0} max={1000} values={values} onChange={vals=>setValues(vals)}
              renderTrack={({props,children})=>(
                <div {...props} className="w-full h-2 bg-gray-300 rounded relative">
                  <div className="absolute h-2 bg-yellow-500 rounded" style={{left:`${(values[0]/1000)*100}%`, width:`${((values[1]-values[0])/1000)*100}%`}} />
                  {children}
                </div>
              )}
              renderThumb={({props})=><div {...props} className="h-5 w-5 bg-yellow-500 rounded-full shadow-lg" />}
            />
            <p className="mt-2 text-gray-700 text-sm">Price: ${values[0]} - ${values[1]}</p>
          </div>
        </div>

        {/* Packages Grid */}
    <div className="w-full lg:w-3/4 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredPackages.map(pkg=>(
            <div key={pkg.id} className="bg-[#f8f9fa] rounded shadow overflow-hidden">
              <a href={pkg.link}><img src={pkg.img} alt={pkg.title} className="w-full h-48 object-cover" /></a>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{pkg.title}</h3>
                <ul className="text-gray-600 space-y-1 text-sm sm:text-base">
                  <li className="flex items-center gap-2"><FaCommentDollar className="text-[#FEA116]" /> <span><strong>Package Price:</strong> {pkg.price}</span></li>
                  <li className="flex items-center gap-2"><FaCalendarAlt className="text-[#FEA116]" /> <span><strong>Number of Days:</strong> {pkg.days}</span></li>
                  <li className="flex items-center gap-2"><FaUsers className="text-[#FEA116]" /> <span><strong>Maximum Persons:</strong> {pkg.persons}</span></li>
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Custom responsive spacing */}
      <style>{`
        @media (max-width: 425px) { .lg\\:w-1\\/4 { width: 100% !important; } }
        @media (max-width: 375px) { .lg\\:w-1\\/4 { width: 100% !important; } }
        @media (max-width: 320px) { .lg\\:w-1\\/4 { width: 100% !important; } }
      `}</style>
    </section>
  );
};

export default PackagesSection;
