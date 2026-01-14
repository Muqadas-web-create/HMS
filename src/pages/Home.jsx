
import React from "react";
import Slider from '../components/IntroBanner/slider'
import BookingSearchForm from "../components/BookingSearchForm/BookingSearchForm";
import WelcomeSection from "../components/WelcomeSection/WelcomeSection";
import LatestRoom from "../components/LatestRoom/LatestRoom";
// import ServiceSection from "../components/ServiceSection/ServiceSection";
import CallToAction from "../components/CallToAction/CallToAction";
import Footer from "../components/Footer/Footer";
// import PackageSection from "../components/PackageSection/PackageSection";
import WhyChooseUs from "../components/FacilitySection/WhyChooseUs";
import FeedbackSection from "../components/FeedbackSection/FeedbackSection";
import BrandsSection from "../components/BrandsSection/BrandsSection";
import OurServices from "../components/OurServicess/OurServices";

function Home() {
  return (
    <>
       <Slider/>
      <BookingSearchForm/>
      <WelcomeSection/>
      <LatestRoom/>
      {/* <ServiceSection/> */}
      <OurServices/>
      <CallToAction/>
      {/* <PackageSection/> */}
      <WhyChooseUs/>
      <FeedbackSection/>
      <BrandsSection/>
      <Footer/>
    </>
  );
}

export default Home;
