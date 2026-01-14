import React, { useState } from "react";
import { Link } from "react-router-dom";

import { motion } from "framer-motion";
import {
  FaBuilding,
  FaLemon,
  FaHiking,
  FaHeadset,
  FaCalendarAlt,
  FaDumbbell,
  FaLongArrowAltRight,
} from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const ServiceSection = () => {
  const [activeId, setActiveId] = useState(null);
  const [servicesCards, setServicesCards] = useState([]);

  const services = [
    {
      id: 1,
      icon: <FaBuilding className="text-7xl mx-auto" />,
      title: "Rooms & Apartment",
      desc: "Great explorer of the truth the ter...",
      link: "/rooms",
      delay: 0.2,
    },
    {
      id: 2,
      icon: <FaLemon className="text-7xl mx-auto" />,
      title: "Food & Restaurant",
      desc: "Great explorer of the truth the ter...",
      link: "/services/food",
      delay: 0.4,
    },
    {
      id: 3,
      icon: <FaHiking className="text-7xl mx-auto" />,
      title: "Spa & Fitness",
      desc: "Great explorer of the truth the ter...",
      link: "/services/spaNfitness",
      delay: 0.6,
    },
    {
      id: 4,
      icon: <FaHeadset className="text-7xl mx-auto" />,
      title: "Sports & Gaming",
      desc: "Great explorer of the truth the ter...",
      link: "/services/sportsNGaming",
      delay: 0.8,
    },
    {
      id: 5,
      icon: <FaCalendarAlt className="text-7xl mx-auto" />,
      title: "Event & Party",
      desc: "Great explorer of the truth the ter...",
      link: "/services/eventNParty",
      delay: 1.0,
    },
    {
      id: 6,
      icon: <FaDumbbell className="text-7xl mx-auto" />,
      title: "GYM & Yoga",
      desc: "Great explorer of the truth the ter...",
      link: "/services/gymNYoga",
      delay: 1.2,
    },
  ];


  return (
  
    <section className="service-section py-32 bg-white text-gray-700">
   
      <div className="container mx-auto px-4">

        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-orange-500 text-2xl mb-7 tracking-wide font-bold">
            Our Services
          </span>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3">
            We Provide Most Exclusive <br /> Hotel & Room Services
          </h1>
        </div>

        {/* Services Carousel */}
        <Swiper
          modules={[Pagination]}
          spaceBetween={30}
          slidesPerView={3}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-16"
        >
          {services.map((service) => {
            const isActive = activeId === service.id;

            return (
              <SwiperSlide key={service.id}>
                  <Link to={service.link || "#"} className="block h-full">

                <motion.div
                  onClick={() =>
                    setActiveId(isActive ? null : service.id)
                  }
                  className={`relative py-16 px-3 text-center cursor-pointer border transition-all duration-300 group
                    ${
                      isActive
                        ? "bg-orange-50 border-orange-500"
                        : "bg-white border-gray-200 hover:bg-[#FEA116] hover:text-white hover:border-[#FEA116] hover:shadow-xl"
                    }`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: service.delay }}
                  viewport={{ once: true }}
                >

                  {/* Counter */}
                  {/* <span
                    className={`absolute -top-5 left-[80%] w-10 h-10 flex items-center justify-center rounded-full shadow-md
                    ${
                      isActive
                        ? "bg-orange-500 text-white"
                        : "bg-white text-orange-500 border border-orange-500"
                    }`}
                  >
                    {service.id}
                  </span> */}
                  {/* Icon */}
                  <div className="mt-6 transition-all duration-500 text-orange-500 group-hover:rotate-[360deg] group-hover:text-orange-500">
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h4 className="text-3xl font-extrabold mt-4 mb-2   group-hover:text-orange-500">
                    {service.title}
                  </h4>

                  {/* Description */}
                  <p className="mb-4 text-[17px]  group-hover:text-orange-500">
                    {service.desc}
                  </p>

                  {/* Link */}
                    <a className="inline-flex items-center gap-2 font-medium  group-hover:text-orange-500">
                      read more <FaLongArrowAltRight />
                    </a>
                </motion.div>
                  </Link>

              </SwiperSlide>
            );
          })}
        </Swiper>

      </div>
    </section>
  );
};

export default ServiceSection;
