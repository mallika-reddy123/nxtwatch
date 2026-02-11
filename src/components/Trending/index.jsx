import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { TailSpin } from "react-loader-spinner";
import { HiFire } from "react-icons/hi";
import Header from "../Header";
import Sidebar from "../Sidebar";
import VideoItem from "../VideoItem";
import { useTheme } from "../../context/ThemeContext";
import "./index.css";

const apiStatusConstants = {
  initial: "INITIAL",
  inProgress: "IN_PROGRESS",
  success: "SUCCESS",
  failure: "FAILURE",
};

const Trending = () => {
  const [videos, setVideos] = useState([]);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);

  const { isDarkTheme, isSidebarExpanded } = useTheme();

  useEffect(() => {
    getTrendingVideos();
  }, []);

  const getTrendingVideos = async () => {
    setApiStatus(apiStatusConstants.inProgress);

    const jwtToken = Cookies.get("jwt_token");
    const apiUrl = "https://apis.ccbp.in/videos/trending";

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
          channel: {
            name: video.channel.name,
            profileImageUrl: video.channel.profile_image_url,
          },
          viewCount: video.view_count,
          publishedAt: video.published_at,
        }));

        setVideos(updatedData);
        setApiStatus(apiStatusConstants.success);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const onRetry = () => {
    getTrendingVideos();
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

  const renderVideosView = () => (
    <ul className="trending-videos-list">
      {videos.map((eachVideo) => (
        <VideoItem key={eachVideo.id} videoDetails={eachVideo} />
      ))}
    </ul>
  );

  const renderTrendingVideos = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderVideosView();
      case apiStatusConstants.failure:
        return renderFailureView();
      case apiStatusConstants.inProgress:
        return renderLoadingView();
      default:
        return null;
    }
  };

  return (
    <div className={`trending-container ${isDarkTheme ? "dark-theme" : ""}`}>
      <Header />
      <div className="trending-content">
        <Sidebar />
        <div
          className={`trending-videos-container ${isSidebarExpanded ? "sidebar-expanded" : "sidebar-mini"}`}
        >
          <div className="trending-header">
            <div className="trending-icon-container">
              <span className="trending-icon">
                <HiFire />
              </span>
            </div>
            <h1 className="trending-heading">Trending</h1>
          </div>

          <div className="trending-videos-content">
            {renderTrendingVideos()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trending;
