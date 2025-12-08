import { Outlet } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import Sidebar from "../components/partials/Sidebar.jsx";
import Header from "../components/partials/Header.jsx";

function MainLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const layoutPageRef = useRef(null); 
  // =============== EXISTING COLLAPSE CHECKER ===================
  useEffect(() => {
    const checkCollapsed = () => {
      if (window.Helpers && window.Helpers.isCollapsed) {
        setIsCollapsed(window.Helpers.isCollapsed());
      }
    };

    checkCollapsed();
    const interval = setInterval(checkCollapsed, 100);

    return () => clearInterval(interval);
  }, []);

  // =============== NEW: SCROLL CLASS HANDLER ===================
 
 useEffect(() => {
    const handleScroll = () => {
      if (!layoutPageRef.current) return;

      if (window.scrollY > 20) {
        layoutPageRef.current.classList.add("window-scrolled");
      } else {
        layoutPageRef.current.classList.remove("window-scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // run once on load

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return (
    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Sidebar />
        <div className="layout-page">
          <Header />
          <div className="content-wrapper">
            <div className="flex-grow-1 px-4">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainLayout;
