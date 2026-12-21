
import { useState } from "react";
import "./Account.css";

const API_URL = "https://visit-store-xzfr.vercel.app/api/auth";

function Account() {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [loggedInUser, setLoggedInUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setIsLoading(true);

    try {
      const endpoint = isLogin ? "login" : "register";

      const body = isLogin
        ? { email, password }
        : { fullName, email, password };

      const response = await fetch(`${API_URL}/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      if (isLogin) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setLoggedInUser(data.user);
        setMessage("Login successful!");
        setPassword("");
      } else {
        setMessage("Account created successfully! Please login.");
        setIsLogin(true);
        setFullName("");
        setPassword("");
      }

      setShowPassword(false);
    } catch (error) {
      setMessage(error.message || "Unable to connect to server.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (event) => {
    event.preventDefault();
    setMessage("");
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send reset link.");
      }

      setMessage(data.message);
    } catch (error) {
      setMessage(error.message || "Unable to connect to server.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setLoggedInUser(null);
    setMessage("You have logged out successfully.");
  };

  return (
    <div className="account-page">
      <div className="account-container">
        <div className="account-welcome">
          <img src="/images/logo.png" alt="Awan Eye Vision" />
          <h1>AWAN EYE VISION</h1>
          <h2>Welcome to Your Account</h2>
          <p>
            Sign in to explore your orders and enjoy a better shopping
            experience.
          </p>
        </div>

        <div className="account-form-section">
          {loggedInUser ? (
            <>
              <h2>Welcome, {loggedInUser.fullName}!</h2>
              <p className="account-subtitle">
                You are successfully logged in.
              </p>
              <p>Email: {loggedInUser.email}</p>

              <button
                type="button"
                className="account-submit-btn"
                onClick={handleLogout}
              >
                LOGOUT
              </button>
            </>
          ) : isForgotPassword ? (
            <>
              <h2>Forgot Password?</h2>
              <p className="account-subtitle">
                Enter your registered email address. We will send you a
                password reset link.
              </p>

              <form onSubmit={handleForgotPassword}>
                <div className="account-input-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter your registered email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="account-submit-btn"
                  disabled={isLoading}
                >
                  {isLoading ? "PLEASE WAIT..." : "SEND RESET LINK"}
                </button>
              </form>

              <p className="account-switch">
                Remember your password?
                <button
                  type="button"
                  onClick={() => {
                    setIsForgotPassword(false);
                    setMessage("");
                  }}
                >
                  {" "}Back to Login
                </button>
              </p>
            </>
          ) : (
            <>
              <div className="account-tabs">
                <button
                  className={isLogin ? "active" : ""}
                  onClick={() => {
                    setIsLogin(true);
                    setMessage("");
                    setShowPassword(false);
                  }}
                  type="button"
                >
                  Login
                </button>

                <button
                  className={!isLogin ? "active" : ""}
                  onClick={() => {
                    setIsLogin(false);
                    setMessage("");
                    setShowPassword(false);
                  }}
                  type="button"
                >
                  Create Account
                </button>
              </div>

              <h2>{isLogin ? "Welcome Back!" : "Create Your Account"}</h2>

              <p className="account-subtitle">
                {isLogin
                  ? "Please enter your details to login."
                  : "Fill in your details to get started."}
              </p>

              <form onSubmit={handleSubmit}>
                {!isLogin && (
                  <div className="account-input-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                )}

                <div className="account-input-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="account-input-group">
                  <label>Password</label>

                  <div className="account-password-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      minLength={8}
                      required
                    />

                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() =>
                        setShowPassword((previous) => !previous)
                      }
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M3 3l18 18" />
                          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                          <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.2-2.3 3.3" />
                          <path d="M6.6 6.6C4.2 8 2.8 10.4 2.5 12c.5 1.3 2 3.4 4.5 5a10 10 0 0 0 5 1.5c1.1 0 2.1-.2 3-.5" />
                        </svg>
                      ) : (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {isLogin && (
                  <div className="account-forgot">
                    <button
                      type="button"
                      onClick={() => {
                        setIsForgotPassword(true);
                        setMessage("");
                      }}
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="account-submit-btn"
                  disabled={isLoading}
                >
                  {isLoading
                    ? "PLEASE WAIT..."
                    : isLogin
                    ? "LOGIN"
                    : "CREATE ACCOUNT"}
                </button>
              </form>

              <p className="account-switch">
                {isLogin
                  ? "Don't have an account?"
                  : "Already have an account?"}

                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setMessage("");
                    setShowPassword(false);
                  }}
                >
                  {isLogin ? " Sign Up" : " Login"}
                </button>
              </p>
            </>
          )}

          {message && (
            <p
              style={{
                color:
                  message.toLowerCase().includes("successful") ||
                  message.toLowerCase().includes("will be sent")
                    ? "green"
                    : "#d93025",
                marginTop: "15px",
                textAlign: "center",
              }}
            >
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Account;
