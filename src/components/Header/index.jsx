import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { FiSun, FiMoon, FiMenu } from "react-icons/fi";
import { BiSearch } from "react-icons/bi";
import { FaUser } from "react-icons/fa";
import { MdLogout } from "react-icons/md";
import { useTheme } from "../../context/ThemeContext";
import "./index.css";

const Header = () => {
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const { isDarkTheme, toggleTheme, toggleSidebar } = useTheme();
  const navigate = useNavigate();

  const onClickLogout = () => {
    setShowLogoutPopup(true);
  };

  const onConfirmLogout = () => {
    Cookies.remove("jwt_token");
    setShowLogoutPopup(false);
    navigate("/login");
  };

  const onCancelLogout = () => {
    setShowLogoutPopup(false);
  };

  const onChangeSearchInput = (event) => {
    setSearchInput(event.target.value);
  };

  const onClickSearchButton = () => {
    if (searchInput.trim()) {
      navigate(`/?search=${encodeURIComponent(searchInput.trim())}`);
    }
  };

  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      onClickSearchButton();
    }
  };

  return (
    <>
      <nav className={`nav-header ${isDarkTheme ? "dark-theme" : ""}`}>
        <div className="nav-content">
          <div className="nav-bar-mobile-logo-container">
            <button
              type="button"
              className="hamburger-button"
              onClick={toggleSidebar}
              data-testid="hamburger"
            >
              <span className="hamburger-icon">
                <FiMenu />
              </span>
            </button>

            <Link to="/">
              <img
                className="website-logo"
                src={
                  isDarkTheme
                    ? "https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png"
                    : "https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                }
                alt="website logo"
              />
            </Link>

            <div className="nav-bar-mobile-icons-container">
              <button
                type="button"
                className="theme-button"
                onClick={toggleTheme}
                data-testid="theme"
              >
                <span className="theme-icon">
                  {isDarkTheme ? <FiSun /> : <FiMoon />}
                </span>
              </button>

              <button type="button" className="nav-mobile-btn">
                <span className="profile-icon">
                  <FaUser />
                </span>
              </button>

              <button
                type="button"
                className="nav-mobile-btn"
                onClick={onClickLogout}
              >
                <span className="logout-icon">
                  <MdLogout />
                </span>
              </button>
            </div>
          </div>

          <div className="nav-bar-large-container">
            <div className="nav-left-section">
              <button
                type="button"
                className="hamburger-button"
                onClick={toggleSidebar}
                data-testid="hamburger"
              >
                <span className="hamburger-icon">
                  <FiMenu />
                </span>
              </button>

              <Link to="/">
                <img
                  className="website-logo"
                  src={
                    isDarkTheme
                      ? "https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png"
                      : "https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                  }
                  alt="website logo"
                />
              </Link>
            </div>

            <div className="nav-search-container">
              <input
                type="search"
                className="nav-search-input"
                placeholder="Search"
                value={searchInput}
                onChange={onChangeSearchInput}
                onKeyDown={onKeyDown}
              />
              <button
                type="button"
                className="nav-search-button"
                onClick={onClickSearchButton}
              >
                <BiSearch className="nav-search-icon" />
              </button>
            </div>

            <div className="nav-menu">
              <button
                type="button"
                className="theme-button"
                onClick={toggleTheme}
                data-testid="theme"
              >
                <span className="theme-icon">
                  {isDarkTheme ? <FiSun /> : <FiMoon />}
                </span>
              </button>

              <span className="profile-icon">
                <FaUser />
              </span>

              <button
                type="button"
                className="logout-desktop-btn"
                onClick={onClickLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {showLogoutPopup && (
        <div className="logout-popup-container">
          <div className={`logout-popup ${isDarkTheme ? "dark-theme" : ""}`}>
            <p className="logout-popup-text">
              Are you sure, you want to logout?
            </p>
            <div className="logout-popup-buttons">
              <button
                type="button"
                className="logout-popup-cancel-btn"
                onClick={onCancelLogout}
              >
                Cancel
              </button>
              <button
                type="button"
                className="logout-popup-confirm-btn"
                onClick={onConfirmLogout}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
