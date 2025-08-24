import React, { useState } from "react";

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const handleIsLoginChange = () => {
    setIsLogin(!isLogin);
  };
  return (
    <div className="container">
      <div className="form-container">
        <div className="form-toggle">
          <button
            onClick={handleIsLoginChange}
            className={isLogin ? "active" : ""}
          >
            Login
          </button>
          <button
            onClick={handleIsLoginChange}
            className={isLogin ? "" : "active"}
          >
            Signup
          </button>
        </div>
        {isLogin ? (
          <>
            <div className="login">
              <h2>Login Form</h2>
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Password" />
              <a href="#">Forgot Password?</a>
              <button>Login</button>
              <p>
                Not a Member?{" "}
                <a href="" onClick={() => handleIsLoginChange()}>
                  Signup now
                </a>
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="login">
              <h2>Signup Form</h2>
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Password" />
              <input type="password" placeholder="Confirm Password" />
              <button>Signup</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthForm;
