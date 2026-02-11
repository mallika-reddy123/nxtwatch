import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Cookies from "js-cookie";
import { TailSpin } from "react-loader-spinner";
import ReactPlayer from "react-player";
import { AiFillLike, AiFillDislike } from "react-icons/ai";
import { MdPlaylistAdd, MdPlaylistAddCheck } from "react-icons/md";
import Header from "../Header";
import Sidebar from "../Sidebar";
import { useTheme, useSavedVideos } from "../../context/ThemeContext";
import "./index.css";

const apiStatusConstants = {
  initial: "INITIAL",
  inProgress: "IN_PROGRESS",
  success: "SUCCESS",
  failure: "FAILURE",
};

const VideoItemDetails = () => {
  const [videoDetails, setVideoDetails] = useState({});
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);

  const { isDarkTheme, isSidebarExpanded } = useTheme();
  const { addVideoToSavedVideos, removeVideoFromSavedVideos, isVideoSaved } =
    useSavedVideos();
  const { id } = useParams();

  useEffect(() => {
    getVideoDetails();
  }, [id]);

  const getVideoDetails = async () => {
    setApiStatus(apiStatusConstants.inProgress);

    const jwtToken = Cookies.get("jwt_token");
    const apiUrl = `https://apis.ccbp.in/videos/${id}`;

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
        const video = fetchedData.video_details;

        const updatedData = {
          id: video.id,
          title: video.title,
          videoUrl: video.video_url,
          thumbnailUrl: video.thumbnail_url,
          channel: {
            name: video.channel.name,
            profileImageUrl: video.channel.profile_image_url,
            subscriberCount: video.channel.subscriber_count,
          },
          viewCount: video.view_count,
          publishedAt: video.published_at,
          description: video.description,
        };

        setVideoDetails(updatedData);
        setApiStatus(apiStatusConstants.success);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const onRetry = () => {
    getVideoDetails();
  };

  const onClickLike = () => {
    setIsLiked((prev) => !prev);
    if (isDisliked) {
      setIsDisliked(false);
    }
  };

  const onClickDislike = () => {
    setIsDisliked((prev) => !prev);
    if (isLiked) {
      setIsLiked(false);
    }
  };

  const onClickSave = () => {
    if (isVideoSaved(videoDetails.id)) {
      removeVideoFromSavedVideos(videoDetails.id);
    } else {
      addVideoToSavedVideos(videoDetails);
    }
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

  const formatSubscriberCount = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  const formatPublishedDate = (publishedDate) => {
    const currentDate = new Date();
    const videoDate = new Date(publishedDate);
    const timeDifference = currentDate - videoDate;
    const daysDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

    if (daysDifference === 0) {
      return "Today";
    }
    if (daysDifference === 1) {
      return "1 day ago";
    }
    if (daysDifference < 30) {
      return `${daysDifference} days ago`;
    }
    if (daysDifference < 365) {
      const monthsDifference = Math.floor(daysDifference / 30);
      return monthsDifference === 1
        ? "1 month ago"
        : `${monthsDifference} months ago`;
    }
    const yearsDifference = Math.floor(daysDifference / 365);
    return yearsDifference === 1
      ? "1 year ago"
      : `${yearsDifference} years ago`;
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

  const renderVideoPlayer = () => (
    <div className="video-player-container">
      <ReactPlayer
        url={videoDetails.videoUrl}
        controls
        width="100%"
        height="500px"
        className="video-player"
      />

      <div className="video-details-info">
        <h1 className={`video-title ${isDarkTheme ? "dark-theme" : ""}`}>
          {videoDetails.title}
        </h1>

        <div className="video-stats-container">
          <div className="video-stats">
            <p className="video-views">
              {formatViewCount(videoDetails.viewCount)} views
            </p>
            <p className="video-published-date">
              • {formatPublishedDate(videoDetails.publishedAt)}
            </p>
          </div>

          <div className="video-actions">
            <button
              type="button"
              className={`action-button ${isLiked ? "active" : ""}`}
              onClick={onClickLike}
            >
              <span className="action-icon">
                <AiFillLike />
              </span>
              Like
            </button>

            <button
              type="button"
              className={`action-button ${isDisliked ? "active" : ""}`}
              onClick={onClickDislike}
            >
              <span className="action-icon">
                <AiFillDislike />
              </span>
              Dislike
            </button>

            <button
              type="button"
              className={`action-button ${isVideoSaved(videoDetails.id) ? "active" : ""}`}
              onClick={onClickSave}
            >
              <span className="action-icon">
                {isVideoSaved(videoDetails.id) ? (
                  <MdPlaylistAddCheck />
                ) : (
                  <MdPlaylistAdd />
                )}
              </span>
              {isVideoSaved(videoDetails.id) ? "Saved" : "Save"}
            </button>
          </div>
        </div>

        <hr className="horizontal-line" />

        <div className="channel-info">
          <img
            src={videoDetails.channel.profileImageUrl}
            alt="channel logo"
            className="channel-profile-image"
          />
          <div className="channel-details">
            <h1 className={`channel-name ${isDarkTheme ? "dark-theme" : ""}`}>
              {videoDetails.channel.name}
            </h1>
            <p className="channel-subscribers">
              {formatSubscriberCount(videoDetails.channel.subscriberCount)}{" "}
              subscribers
            </p>
          </div>
        </div>

        <p className={`video-description ${isDarkTheme ? "dark-theme" : ""}`}>
          {videoDetails.description}
        </p>
      </div>
    </div>
  );

  const renderVideoDetails = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderVideoPlayer();
      case apiStatusConstants.failure:
        return renderFailureView();
      case apiStatusConstants.inProgress:
        return renderLoadingView();
      default:
        return null;
    }
  };

  return (
    <div
      className={`video-item-details-container ${isDarkTheme ? "dark-theme" : ""}`}
    >
      <Header />
      <div className="video-item-details-content">
        <Sidebar />
        <div
          className={`video-details-container ${isSidebarExpanded ? "sidebar-expanded" : "sidebar-mini"}`}
        >
          {renderVideoDetails()}
        </div>
      </div>
    </div>
  );
};

export default VideoItemDetails;
