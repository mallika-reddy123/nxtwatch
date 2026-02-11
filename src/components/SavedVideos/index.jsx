import React from "react";
import { CgPlayListAdd } from "react-icons/cg";
import Header from "../Header";
import Sidebar from "../Sidebar";
import VideoItem from "../VideoItem";
import { useTheme, useSavedVideos } from "../../context/ThemeContext";
import "./index.css";

const SavedVideos = () => {
  const { isDarkTheme, isSidebarExpanded } = useTheme();
  const { savedVideos } = useSavedVideos();

  const renderNoSavedVideosView = () => (
    <div className="no-saved-videos-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
        alt="no saved videos"
        className="no-saved-videos-image"
      />
      <h1 className="no-saved-videos-heading">No saved videos found</h1>
      <p className="no-saved-videos-text">
        You can save your videos while watching them
      </p>
    </div>
  );

  const renderSavedVideosView = () => (
    <ul className="saved-videos-list">
      {savedVideos.map((eachVideo) => (
        <VideoItem key={eachVideo.id} videoDetails={eachVideo} />
      ))}
    </ul>
  );

  const renderSavedVideos = () => {
    const hasSavedVideos = savedVideos.length > 0;
    return hasSavedVideos ? renderSavedVideosView() : renderNoSavedVideosView();
  };

  return (
    <div
      className={`saved-videos-container ${isDarkTheme ? "dark-theme" : ""}`}
    >
      <Header />
      <div className="saved-videos-content">
        <Sidebar />
        <div
          className={`saved-videos-main-container ${isSidebarExpanded ? "sidebar-expanded" : "sidebar-mini"}`}
        >
          <div className="saved-videos-header">
            <div className="saved-videos-icon-container">
              <span className="saved-videos-icon">
                <CgPlayListAdd />
              </span>
            </div>
            <h1 className="saved-videos-heading">Saved Videos</h1>
          </div>

          <div className="saved-videos-body">{renderSavedVideos()}</div>
        </div>
      </div>
    </div>
  );
};

export default SavedVideos;
