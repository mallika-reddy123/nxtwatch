import React, { useRef, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import "./index.css";

// Static shorts data - no API calls
const shortsData = [
  {
    id: "short1",
    title: "Amazing Nature Photography Tips",
    views: "2.3M",
    videoUrl:
      "https://sample-videos.com/zip/10/mp4/480/SampleVideo_480x270_1mb.mp4",
    thumbnailImage: "https://picsum.photos/400/700?random=1",
  },
  {
    id: "short2",
    title: "Quick Cooking Hack for Beginners",
    views: "1.8M",
    videoUrl:
      "https://sample-videos.com/zip/10/mp4/480/SampleVideo_480x270_2mb.mp4",
    thumbnailImage: "https://picsum.photos/400/700?random=2",
  },
  {
    id: "short3",
    title: "JavaScript Tips in 60 Seconds",
    views: "3.1M",
    videoUrl:
      "https://sample-videos.com/zip/10/mp4/480/SampleVideo_480x270_5mb.mp4",
    thumbnailImage: "https://picsum.photos/400/700?random=3",
  },
  {
    id: "short4",
    title: "Fitness Routine for Busy People",
    views: "892K",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnailImage: "https://picsum.photos/400/700?random=4",
  },
  {
    id: "short5",
    title: "DIY Home Decor Ideas",
    views: "1.2M",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnailImage: "https://picsum.photos/400/700?random=5",
  },
  {
    id: "short6",
    title: "Travel Photography Secrets",
    views: "654K",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnailImage: "https://picsum.photos/400/700?random=6",
  },
];

const ShortsRow = () => {
  const { isDarkTheme } = useTheme();
  const [playingShorts, setPlayingShorts] = useState(new Set());

  const handleShortClick = (shortId, videoRef) => {
    const newPlayingShorts = new Set(playingShorts);

    if (playingShorts.has(shortId)) {
      // Stop playing
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
      newPlayingShorts.delete(shortId);
    } else {
      // Start playing
      if (videoRef.current) {
        videoRef.current.play().catch(() => {
          // Handle autoplay restrictions gracefully
        });
      }
      newPlayingShorts.add(shortId);
    }

    setPlayingShorts(newPlayingShorts);
  };

  const ShortCard = ({ short }) => {
    const videoRef = useRef(null);
    const isPlaying = playingShorts.has(short.id);

    return (
      <div className="short-card">
        <div
          className="short-video-container"
          onClick={() => handleShortClick(short.id, videoRef)}
        >
          {/* Thumbnail Image - shown by default */}
          {!isPlaying && (
            <>
              <img
                src={short.thumbnailImage}
                alt={short.title}
                className="short-thumbnail"
              />
              <div className="play-icon-overlay">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </>
          )}

          {/* Video Element - shown when playing */}
          {isPlaying && (
            <>
              <video
                ref={videoRef}
                className="short-video"
                muted
                loop
                playsInline
                autoPlay
              >
                <source src={short.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="pause-icon-overlay">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              </div>
            </>
          )}

          <div className="short-overlay"></div>

          <div className="short-info">
            <h3 className={`short-title ${isDarkTheme ? "dark-theme" : ""}`}>
              {short.title}
            </h3>
            <p className="short-views">{short.views} views</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`shorts-section ${isDarkTheme ? "dark-theme" : ""}`}>
      <div className="shorts-header">
        <div className="shorts-header-content">
          <div className="shorts-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 14.65v-5.3L16 12l-6 2.65zm7.77-4.33c-.77-.32-1.2-.5-1.2-.5L18 9.5c1.1 0 2-.9 2-2v-5c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v5c0 1.1.9 2 2 2l1.43.32c0 0-.43.18-1.2.5-.77.32-1.23.78-1.23 1.44v5.24c0 .66.46 1.12 1.23 1.44.77.32 1.2.5 1.2.5L6 21.5c-1.1 0-2-.9-2-2v-5c0-1.1.9-2 2-2l12 0c1.1 0 2 .9 2 2v5c0 1.1-.9 2-2 2l-1.43-.32c0 0 .43-.18 1.2-.5.77-.32 1.23-.78 1.23-1.44V13.09c0-.66-.46-1.12-1.23-1.44z" />
            </svg>
          </div>
          <h2 className={`shorts-title ${isDarkTheme ? "dark-theme" : ""}`}>
            Shorts
          </h2>
        </div>
      </div>

      <div className="shorts-container">
        <div className="shorts-scroll">
          {shortsData.map((short) => (
            <ShortCard key={short.id} short={short} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShortsRow;
