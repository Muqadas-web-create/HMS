import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MdMenu, MdClose } from "react-icons/md";

function Menu() {
  const [open, setOpen] = useState(false);
  const [data1, setData1] = useState(null);
//   useEffect(()=>{
//     fetch("https://hms.itscripto.com/api/footer")
//     .then((res)=> res.json())
//     .then((result)=>{
//       setData1(result.data);
//       console.log("API data:", result.data);
//     })
//     .catch((err)=>{
//       console.log(err);
//     });
//   },
// []);
// console.log(data1);
useEffect(() => {
  fetch("https://hms.itscripto.com/api/homepage/header")
    .then((res) => res.json())
    .then((result) => {
      setData1(result.data);

      console.log("header logo path:", result.data.logo);

      
      console.log(
        "Full logo URL:",
        `https://hms.itscripto.com/storage/${result.data.logo}`
      );
    })
    .catch((err) => {
      console.log(err);
    });
}, []);


  // const services = [
  //   { title: "Rooms", link: "/rooms" },
  //   { title: "Food & Restaurant", link: "/services/food" },
  // ];
const services = [
  { title: "Rooms & Appartment", link: "/services/roomsNAppartment" },
  { title: "Food & Restaurant", link: "/services/food" },
  { title: "Spa & Fitness", link: "/services/spaNfitness" },
  { title: "Sports & Gaming", link: "/services/sportsNGaming" },
  { title: "Event & Party", link: "/services/eventNParty" },
  { title: "GYM & Yoga", link: "/services/gymNYoga" },
];

  return (
    <>
      <header className="w-full bg-[#0F172B]">
        <div className="container md:flex justify-between mx-auto flex items-center px-6 py-1">

          {/* Logo */}
          <div className="logo -mt-2 pt-2">
            <Link to="/">
              <img
                src="https://php82.kreativdev.com/hotelia/demo/assets/img/1630128686.png"
                alt="Website Logo"
                className="h-14 lg: md:w-[40px] lg:h-20  lg:ml-10  lg:w-[200px] "
              />
                {/* {data1?.logo ? (
                <img
               src={`https://hms.itscripto.com/${data1.logo}`}
               alt="Footer Logo"
               className="h-14 lg:h-20 lg:ml-10 lg:w-[200px]"
      />
    ) : (
      <p className="text-white">Loading...</p>
    )} */}
     {/* {data1?.logo ? (
      <img
        src={`https://hms.itscripto.com/storage/${data1.logo}`}
        alt="Header Logo"
        className="h-14 lg:h-20 lg:ml-10 lg:w-[200px]"
      />
    ) : (
      <p className="text-white">Loading...</p>
    )} */}
            </Link>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-6 ml-auto">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about-us" className="nav-link">About</Link>

       <div className="relative group">
  {/* <span className="nav-link cursor-pointer">Services</span> */}
<span className="nav-link cursor-pointer" onClick={(e) => e.preventDefault()}>
  <a href="#">Services</a>
</span>

  <ul className="absolute left-0 top-full bg-white text-[#0F172B] shadow-lg
    min-w-[220px] p-2 opacity-0 invisible
    group-hover:opacity-100 group-hover:visible
    transition-all duration-300 z-50"
  >
    {services.map((item, index) => (
      <li key={index}>
        <Link to={item.link} className="block px-4 py-2 whitespace-nowrap hover:bg-[#FEA116] hover:text-white">
          {item.title}
        </Link>
      </li>
    ))}
  </ul>
</div>

            <Link to="/rooms" className="nav-link">Rooms</Link>
            {/* <Link to="/packages" className="nav-link">Packages</Link> */}
            <Link to="/blogs" className="nav-link">Blog</Link>
            <Link to="/gallery" className="nav-link">Gallery</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </nav>

          {/* Hamburger Button */}
          <button
            className=" lg:hidden text-white text-4xl "
            onClick={() => setOpen(!open)}
          >
            {open ? <MdClose /> : <MdMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden bg-[#0F172B] px-6 pb-4 text-white space-y-3">

            <Link to="/" className="mobile-link" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/about-us" className="mobile-link" onClick={() => setOpen(false)}>About</Link>

            {/* Services Dropdown in mobile */}
            <div>
              <p className="mobile-link font-semibold">Services</p>
              <div className="pl-4 space-y-1">
                {services.map((item, index) => (
                  <Link
                    key={index}
                    to={item.link}
                    className="block py-1 hover:text-[#FEA116]"
                    onClick={() => setOpen(false)}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
           <Link to="/rooms" className="mobile-link" onClick={() => setOpen(false)}>Rooms</Link>
            <Link to="/packages" className="mobile-link" onClick={() => setOpen(false)}>Packages</Link>
            <Link to="/blogs" className="mobile-link" onClick={() => setOpen(false)}>Blog</Link>
            <Link to="/gallery" className="mobile-link" onClick={() => setOpen(false)}>Gallery</Link>
            <Link to="/contact" className="mobile-link" onClick={() => setOpen(false)}>Contact</Link>
          </div>
        )}
      </header>

      {/* Custom CSS */}
      <style>
        {`
          .nav-link {
            color: white;
            font-size: 1.2rem;
            font-weight: 600;
          }
          .nav-link:hover {
            color: #FEA116;
          }
          .mobile-link {
            display: block;
            padding: 10px 0;
            font-size: 1.1rem;
          }
          .mobile-link:hover {
            color: #FEA116;
          }
        `}
      </style>
    </>
  );
}

export default Menu;
