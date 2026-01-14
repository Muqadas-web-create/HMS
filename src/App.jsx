import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Topbar from "./components/Topbar/Topbar.jsx";
import Home from "./pages/Home.jsx";
import Menu from './components/Menu/Menu.jsx'
import Services from './pages/Services.jsx'
import Rooms from './pages/Rooms.jsx'
import Package from './pages/Package.jsx'
import Gallery from './pages/Gallery.jsx'
import Contact from './pages/Contact.jsx'
import Blog from './pages/Blog.jsx'
import FAQs from './pages/FAQs.jsx'
import BlogDetailPage from './pages/BlogDetailpage.jsx';
import AboutUs from './pages/AboutUs.jsx';
import TermsNConditions from './pages/TermsNConditions.jsx';
import Login from './pages/Login.jsx';
import SignUp from './pages/SignUp.jsx';
import RoomsNAppartment from './pages/RoomsNAppartment.jsx';
import FoodPage from './pages/FoodPage.jsx';
import SpaNfitness from './pages/spaNfitness.jsx';
import RoomsDetailPage from './pages/RoomsDetailPage.jsx';
import SportsNGaming from './pages/SportsNGaming.jsx';
import EventNParty from './pages/EventNParty.jsx';
import GymNYoga from './pages/GymNYoga.jsx';



function App() {
  return (
    <Router>
      <Topbar />
      <Menu/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/rooms" element={<Rooms/>} />
        <Route path="/packages" element={<Package/>} />
        <Route path="/blogDetail/:id" element={<BlogDetailPage/>} />
        <Route path="/roomsDetailPage/:id" element={<RoomsDetailPage />} />
        <Route path="/blogs" element={<Blog/>} />
        <Route path="/Gallery" element={<Gallery/>} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/faqs" element={<FAQs/>} />
        <Route path="/about-us" element={<AboutUs/>} />
        <Route path="/terms-and-conditions" element={<TermsNConditions/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<SignUp/>} />
        <Route path="/services/roomsNAppartment" element={<RoomsNAppartment/>} />
        <Route path="/services/food" element={<FoodPage />} />
         <Route path="/services/spaNfitness" element={<SpaNfitness/>} />
        <Route path="/services/sportsNGaming" element={<SportsNGaming/>} />
        <Route path="/services/eventNParty" element={<EventNParty/>} />
       <Route path="/services/gymNYoga" element={<GymNYoga/>} />

      </Routes>
    </Router>
  );
}

export default App;

{/* <Route path="/services" element={<><Menu /><Services /></>} /> */}
