import React, { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useTheme } from "../../context/ThemeContext";
import "./index.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { isDarkTheme } = useTheme();
  const navigate = useNavigate();

  const jwtToken = Cookies.get("jwt_token");

  useEffect(() => {
    if (jwtToken !== undefined) {
      navigate("/");
    }
  }, [jwtToken, navigate]);

  const onSubmitSuccess = (jwtToken) => {
    Cookies.set("jwt_token", jwtToken, { expires: 30 });
    navigate("/");
  };

  const onSubmitFailure = (errorMsg) => {
    setErrorMsg(errorMsg);
    setIsLoading(false);
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    const userDetails = { username, password };
    const url = "https://apis.ccbp.in/login";
    const options = {
      method: "POST",

      body: JSON.stringify(userDetails),
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();

      if (response.ok) {
        onSubmitSuccess(data.jwt_token);
      } else {
        onSubmitFailure(data.error_msg);
      }
    } catch (error) {
      onSubmitFailure("Something went wrong. Please try again.");
    }
  };

  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className={`login-container ${isDarkTheme ? "dark-theme" : ""}`}>
      <div className="login-card">
        <div className="logo-container">
          <img
            src={
              isDarkTheme
                ? "https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png"
                : "https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            }
            alt="nxt watch logo"
            className="login-logo"
          />
        </div>

        <form className="form-container" onSubmit={submitForm}>
          <div className="input-container">
            <label htmlFor="username" className="input-label">
              USERNAME
            </label>
            <input
              type="text"
              id="username"
              className="username-input-field"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Username"
            />
          </div>

          <div className="input-container">
            <label htmlFor="password" className="input-label">
              PASSWORD
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              className="password-input-field"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
            />
          </div>

          <div className="checkbox-container">
            <input
              type="checkbox"
              id="checkbox"
              className="checkbox-input"
              checked={showPassword}
              onChange={() => setShowPassword((prev) => !prev)}
            />
            <label htmlFor="checkbox" className="checkbox-label">
              Show Password
            </label>
          </div>

          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? "Loading..." : "Login"}
          </button>

          {errorMsg && <p className="error-message">*{errorMsg}</p>}
        </form>
      </div>
    </div>
  );
};

export default Login;
