import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();
const SavedVideosContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const useSavedVideos = () => {
  const context = useContext(SavedVideosContext);
  if (!context) {
    throw new Error("useSavedVideos must be used within a SavedVideosProvider");
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      // On mobile, close expanded sidebar when resizing
      if (!desktop && isSidebarExpanded) {
        setIsSidebarExpanded(false);
      }
    };

    // Set initial state
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isSidebarExpanded]);

  const toggleTheme = () => {
    setIsDarkTheme((prev) => !prev);
  };

  const toggleSidebar = () => {
    // Toggle between mini (false) and expanded (true) sidebar
    setIsSidebarExpanded((prev) => !prev);
  };

  const closeSidebar = () => {
    // Close expanded sidebar (return to mini on desktop, hide completely on mobile)
    setIsSidebarExpanded(false);
  };

  const value = {
    isDarkTheme,
    toggleTheme,
    isSidebarExpanded,
    toggleSidebar,
    closeSidebar,
    isDesktop,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const SavedVideosProvider = ({ children }) => {
  const [savedVideos, setSavedVideos] = useState([]);

  const addVideoToSavedVideos = (video) => {
    setSavedVideos((prev) => {
      const isVideoAlreadySaved = prev.some(
        (savedVideo) => savedVideo.id === video.id,
      );
      if (!isVideoAlreadySaved) {
        return [...prev, video];
      }
      return prev;
    });
  };

  const removeVideoFromSavedVideos = (videoId) => {
    setSavedVideos((prev) => prev.filter((video) => video.id !== videoId));
  };

  const isVideoSaved = (videoId) => {
    return savedVideos.some((video) => video.id === videoId);
  };

  const value = {
    savedVideos,
    addVideoToSavedVideos,
    removeVideoFromSavedVideos,
    isVideoSaved,
  };

  return (
    <SavedVideosContext.Provider value={value}>
      {children}
    </SavedVideosContext.Provider>
  );
};
