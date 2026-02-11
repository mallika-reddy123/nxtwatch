import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import "./index.css";

const VideoItem = ({ videoDetails }) => {
  const { isDarkTheme } = useTheme();

  const { id, title, thumbnailUrl, channel, viewCount, publishedAt } =
    videoDetails;

  const formatViewCount = (count) => {
    if (count >= 1000000) {
      return `${Math.floor(count / 1000000)}M`;
    }
    if (count >= 1000) {
      return `${Math.floor(count / 1000)}K`;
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

  return (
    <li className="video-item">
      <Link to={`/videos/${id}`} className="video-item-link">
        <img
          src={thumbnailUrl}
          alt="video thumbnail"
          className="video-thumbnail"
        />
        <div className="video-details">
          <div className="video-profile">
            <img
              src={channel.profileImageUrl}
              alt="channel logo"
              className="channel-profile-image"
            />
          </div>
          <div className="video-info">
            <p className={`video-title ${isDarkTheme ? "dark-theme" : ""}`}>
              {title}
            </p>
            <p className="channel-name">{channel.name}</p>
            <div className="video-meta">
              <p className="view-count">{formatViewCount(viewCount)} views</p>
              <p className="published-date">
                • {formatPublishedDate(publishedAt)}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </li>
  );
};

export default VideoItem;
