import React from "react";
import { Link, useLocation } from "react-router-dom";
import { AiOutlineHome, AiFillHome } from "react-icons/ai";
import { HiFire } from "react-icons/hi";
import { SiYoutubegaming } from "react-icons/si";
import { CgPlayListAdd } from "react-icons/cg";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { useTheme } from "../../context/ThemeContext";
import "./index.css";

const Sidebar = () => {
  const { isDarkTheme, isSidebarExpanded, closeSidebar, isDesktop } =
    useTheme();
  const location = useLocation();
  const { pathname } = location;

  const menuItems = [
    {
      id: "HOME",
      displayText: "Home",
      path: "/",
      iconActive: AiFillHome,
      iconInactive: AiOutlineHome,
    },
    {
      id: "TRENDING",
      displayText: "Trending",
      path: "/trending",
      iconActive: HiFire,
      iconInactive: HiFire,
    },
    {
      id: "GAMING",
      displayText: "Gaming",
      path: "/gaming",
      iconActive: SiYoutubegaming,
      iconInactive: SiYoutubegaming,
    },
    {
      id: "SAVED_VIDEOS",
      displayText: "Saved videos",
      path: "/saved-videos",
      iconActive: CgPlayListAdd,
      iconInactive: CgPlayListAdd,
    },
  ];

  return (
    <>
      {/* Overlay - only show on mobile when sidebar is expanded */}
      {!isDesktop && isSidebarExpanded && (
        <div className="sidebar-overlay" onClick={closeSidebar} />
      )}

      <nav
        className={`sidebar ${isDarkTheme ? "dark-theme" : ""} ${
          isSidebarExpanded ? "expanded" : "mini"
        }`}
      >
        {/* Close button - only show on mobile when expanded */}
        {!isDesktop && isSidebarExpanded && (
          <div className="sidebar-header">
            <button
              type="button"
              className="sidebar-close-button"
              onClick={closeSidebar}
            >
              <IoMdClose />
            </button>
          </div>
        )}

        <ul className="sidebar-list">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;

            return (
              <li key={item.id} className="sidebar-list-item">
                <Link
                  to={item.path}
                  className={`sidebar-link ${isActive ? "active" : ""}`}
                  onClick={() => {
                    // On desktop: return to mini state when clicking menu items
                    // On mobile: close sidebar completely
                    if (isSidebarExpanded) {
                      closeSidebar();
                    }
                  }}
                  title={item.displayText} // Tooltip for mini sidebar
                >
                  <span className="sidebar-icon">
                    {React.createElement(
                      isActive ? item.iconActive : item.iconInactive,
                    )}
                  </span>
                  {/* Show text only when expanded */}
                  {isSidebarExpanded && (
                    <span className="sidebar-link-text">
                      {item.displayText}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Show footer only when expanded */}
        {isSidebarExpanded && (
          <div className="sidebar-footer">
            <h1 className="contact-us-heading">CONTACT US</h1>
            <div className="social-icons">
              <span className="social-icon">
                <FaFacebook />
              </span>
              <span className="social-icon">
                <FaTwitter />
              </span>
              <span className="social-icon">
                <FaLinkedin />
              </span>
            </div>
            <p className="footer-description">
              Enjoy! Now to see your channels and recommendations!
            </p>
          </div>
        )}
      </nav>
    </>
  );
};

export default Sidebar;
