import { Outlet } from "react-router";
import Navbar from "../components/navbar/Navbar";
import HeroSection from "../components/heroSection/HeroSection";
import Footer from "../components/footer/Footer";

export default function Mainlayout() {
  return (
    <div>
      {/* <Navbar /> */}
      {/* <HeroSection /> */}
      <main className="bg-[#F5F5F5]">
        <Outlet />
      </main>
      {/* <Footer /> */}
    </div>
  );
}
