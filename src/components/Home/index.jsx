import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Cookies from "js-cookie";
import { TailSpin } from "react-loader-spinner";
import Header from "../Header";
import Sidebar from "../Sidebar";
import VideoItem from "../VideoItem";
import ShortsRow from "../ShortsRow";
import { useTheme } from "../../context/ThemeContext";
import "./index.css";

const apiStatusConstants = {
  initial: "INITIAL",
  inProgress: "IN_PROGRESS",
  success: "SUCCESS",
  failure: "FAILURE",
};

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [showBanner, setShowBanner] = useState(true);
  const location = useLocation();

  const { isDarkTheme, isSidebarExpanded } = useTheme();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const searchQuery = searchParams.get("search") || "";
    getVideos(searchQuery);
  }, [location.search]);

  const getVideos = async (searchValue = "") => {
    setApiStatus(apiStatusConstants.inProgress);

    const jwtToken = Cookies.get("jwt_token");
    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchValue}`;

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

  const onCloseBanner = () => {
    setShowBanner(false);
  };

  const onRetry = () => {
    getVideos();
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

  const renderNoVideosView = () => (
    <div className="no-videos-view">
      <img
        className="no-videos-image"
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
        alt="no videos"
      />
      <h1 className="no-videos-heading">No Search results found</h1>
      <p className="no-videos-note">
        Try different key words or remove search filter
      </p>
      <button className="retry-button" type="button" onClick={onRetry}>
        Retry
      </button>
    </div>
  );

  const renderVideosView = () => {
    const shouldShowVideos = videos.length > 0;

    return shouldShowVideos ? (
      <ul className="videos-list">
        {videos.map((eachVideo) => (
          <VideoItem key={eachVideo.id} videoDetails={eachVideo} />
        ))}
      </ul>
    ) : (
      renderNoVideosView()
    );
  };

  const renderAllVideos = () => {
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
    <div className={`home-container ${isDarkTheme ? "dark-theme" : ""}`}>
      <Header />
      <div className="home-content">
        <Sidebar />
        <div
          className={`home-videos-container ${isSidebarExpanded ? "sidebar-expanded" : "sidebar-mini"}`}
        >
          {showBanner && (
            <div className="banner-container" data-testid="banner">
              <div className="banner-content">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                  alt="nxt watch logo"
                  className="banner-logo"
                />
                <p className="banner-text">
                  Buy Nxt Watch Premium prepaid plans with UPI
                </p>
                <button type="button" className="get-it-now-button">
                  GET IT NOW
                </button>
              </div>
              <button
                type="button"
                className="banner-close-button"
                onClick={onCloseBanner}
                data-testid="close"
              >
                ✕
              </button>
            </div>
          )}

          <ShortsRow />
          <div className="videos-container">{renderAllVideos()}</div>
        </div>
      </div>
    </div>
  );
};

export default Home;
