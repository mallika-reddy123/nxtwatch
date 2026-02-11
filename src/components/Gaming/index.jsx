import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { TailSpin } from "react-loader-spinner";
import { SiYoutubegaming } from "react-icons/si";
import Header from "../Header";
import Sidebar from "../Sidebar";
import { useTheme } from "../../context/ThemeContext";
import "./index.css";

const apiStatusConstants = {
  initial: "INITIAL",
  inProgress: "IN_PROGRESS",
  success: "SUCCESS",
  failure: "FAILURE",
};

const Gaming = () => {
  const [gamingVideos, setGamingVideos] = useState([]);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);

  const { isDarkTheme, isSidebarExpanded } = useTheme();

  useEffect(() => {
    getGamingVideos();
  }, []);

  const getGamingVideos = async () => {
    setApiStatus(apiStatusConstants.inProgress);

    const jwtToken = Cookies.get("jwt_token");
    const apiUrl = "https://apis.ccbp.in/videos/gaming";

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: "GET",
    };

    try {
      const response = await fetch(apiUrl, options);

      if (response.ok) {
        const fetchedData = await response.json();

        const updatedData = fetchedData.videos.map((video) => ({
          id: video.id,
          title: video.title,
          thumbnailUrl: video.thumbnail_url,
          viewCount: video.view_count,
        }));

        setGamingVideos(updatedData);
        setApiStatus(apiStatusConstants.success);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const onRetry = () => {
    getGamingVideos();
  };

  const formatViewCount = (count) => {
    if (count >= 1000000) {
      return `${Math.floor(count / 1000000)}M`;
    }
    if (count >= 1000) {
      return `${Math.floor(count / 1000)}K`;
    }
    return count.toString();
  };

  const renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <TailSpin color="#3b82f6" height="50" width="50" />
    </div>
  );

  const renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src={
          isDarkTheme
            ? "https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png"
            : "https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
        }
        alt="failure view"
        className="failure-view-image"
      />
      <h1 className="failure-view-heading">Oops! Something Went Wrong</h1>
      <p className="failure-view-text">
        We are having some trouble to complete your request. Please try again.
      </p>
      <button className="retry-button" type="button" onClick={onRetry}>
        Retry
      </button>
    </div>
  );

  const renderGamingVideosView = () => (
    <ul className="gaming-videos-list">
      {gamingVideos.map((video) => (
        <li key={video.id} className="gaming-video-item">
          <img
            src={video.thumbnailUrl}
            alt="video thumbnail"
            className="gaming-video-thumbnail"
          />
          <div className="gaming-video-details">
            <p
              className={`gaming-video-title ${isDarkTheme ? "dark-theme" : ""}`}
            >
              {video.title}
            </p>
            <p className="gaming-video-view-count">
              {formatViewCount(video.viewCount)} Watching Worldwide
            </p>
          </div>
        </li>
      ))}
    </ul>
  );

  const renderGamingVideos = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderGamingVideosView();
      case apiStatusConstants.failure:
        return renderFailureView();
      case apiStatusConstants.inProgress:
        return renderLoadingView();
      default:
        return null;
    }
  };

  return (
    <div className={`gaming-container ${isDarkTheme ? "dark-theme" : ""}`}>
      <Header />
      <div className="gaming-content">
        <Sidebar />
        <div
          className={`gaming-videos-container ${isSidebarExpanded ? "sidebar-expanded" : "sidebar-mini"}`}
        >
          <div className="gaming-header">
            <div className="gaming-icon-container">
              <span className="gaming-icon">
                <SiYoutubegaming />
              </span>
            </div>
            <h1 className="gaming-heading">Gaming</h1>
          </div>

          <div className="gaming-videos-content">{renderGamingVideos()}</div>
        </div>
      </div>
    </div>
  );
};

export default Gaming;
