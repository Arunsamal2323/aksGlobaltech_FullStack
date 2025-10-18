/** @format */

import About from "./components/About";
import Header from "./components/Header";
import { Toaster } from "react-hot-toast";
import { Routes, Route } from "react-router-dom";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import ClientReviews from "./components/ClientReviews";
import Footer from "./components/Footer";
import AboutUs from "./pages/AboutUs";
import BlockchainDevelopment from "./pages/BlockchainDevelopment";
import Blog from "./pages/blog/Blog";
import Career from "./pages/Career";
import ContactUs from "./pages/ContactUs";
import DataScience from "./pages/DataScience";
import DigitalMarketing from "./pages/DigitalMarketing";
import ITConsulting from "./pages/ITConsulting";
import MobileAppDevelopment from "./pages/MobileAppDevelopment";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Projects from "./pages/Projects";
import SoftwareDevelopment from "./pages/SoftwareDevelopment";
import TermsAndConditions from "./pages/TermsAndConditions";
import NotFound from "./components/NotFound";
import './App.css'
import InternshipPrograms from "./pages/Internship/InternshipPrograms";
import Services from "./pages/Services";
import WhatsAppButton from "./components/WhatsAppButton";
import BlogDetail from "./pages/blog/BlogDetail";

function App() {
  return (
    <>
      <Header />
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Hero />
              <Services />
              <About />
              <Portfolio />
              <ClientReviews />
            </div>
          }
        />

        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogDetail />} />
        <Route path="/career" element={<Career />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/terms-conditions" element={<TermsAndConditions />} />
        <Route path="/internship" element={<InternshipPrograms />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/blockchain" element={<BlockchainDevelopment />} />
        <Route path="/services/datascience" element={<DataScience />} />
        
        <Route
          path="services/digital-marketing"
          element={<DigitalMarketing />}
        />
        <Route path="services/it-consulting" element={<ITConsulting />} />
        <Route
          path="services/mobile-app-development"
          element={<MobileAppDevelopment />}
        />
        <Route
          path="services/software-development"
          element={<SoftwareDevelopment />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <WhatsAppButton/>

      <Footer />
    </>
  );
}

export default App;
