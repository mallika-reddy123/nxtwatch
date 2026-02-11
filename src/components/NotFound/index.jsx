import React from "react";
import Header from "../Header";
import Sidebar from "../Sidebar";
import { useTheme } from "../../context/ThemeContext";
import "./index.css";

const NotFound = () => {
  const { isDarkTheme } = useTheme();

  return (
    <div className={`not-found-container ${isDarkTheme ? "dark-theme" : ""}`}>
      <Header />
      <div className="not-found-content">
        <Sidebar />
        <div className="not-found-main-container">
          <div className="not-found-view">
            <img
              src={
                isDarkTheme
                  ? "https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png"
                  : "https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png"
              }
              alt="not found"
              className="not-found-image"
            />
            <h1 className="not-found-heading">Page Not Found</h1>
            <p className="not-found-text">
              We are sorry, the page you requested could not be found.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
