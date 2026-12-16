
import { useState } from "react";
import "./Account.css";

function Account() {
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Account functionality will be connected soon!");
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
          <div className="account-tabs">
            <button
              className={isLogin ? "active" : ""}
              onClick={() => setIsLogin(true)}
              type="button"
            >
              Login
            </button>

            <button
              className={!isLogin ? "active" : ""}
              onClick={() => setIsLogin(false)}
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
                  required
                />
              </div>
            )}

            <div className="account-input-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="account-input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                required
              />
            </div>

            {isLogin && (
              <div className="account-forgot">
                <button
                  type="button"
                  onClick={() =>
                    alert("Password recovery will be available soon.")
                  }
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button type="submit" className="account-submit-btn">
              {isLogin ? "LOGIN" : "CREATE ACCOUNT"}
            </button>
          </form>

          <p className="account-switch">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? " Sign Up" : " Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Account;
