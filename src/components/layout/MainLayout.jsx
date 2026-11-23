
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router"

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#100713]">
      <Navbar />

      <Outlet />

      <Footer />
    </div>
  );
}

export default MainLayout;
