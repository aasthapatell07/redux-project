import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";
import { useEffect } from "react";

const Login = () => {
  const navigate = useNavigate();

  useEffect(() => {
  const user = localStorage.getItem("user");

  if (user) {
    navigate("/");
  }
}, [navigate]);

  
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);

  const handleSendOtp = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("OTP Sent! Check backend terminal.");
        setStep(2);
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Backend Connection Failed");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          otp: otp.trim(),
        }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem(
          "user",
          JSON.stringify({
            name: data.name,
            email: data.email,
          })
        );

        alert("Login Successful! 🚀");
        navigate("/");
        window.location.reload();
      } else {
        alert("Invalid OTP! Try again.");
      }
    } catch (error) {
      alert("Verification Failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{step === 1 ? "Login with OTP" : "Enter OTP"}</h2>

        {step === 1 ? (
          <>
            <form onSubmit={handleSendOtp}>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="login-btn">
                Send OTP
              </button>
            </form>

            <div className="signup-redirect">
              Don't have an account?
              <Link to="/signup"> Create one</Link>
            </div>
          </>
        ) : (
          <form onSubmit={handleVerifyOtp}>
            <p>OTP sent to: {email}</p>

            <input
              type="text"
              placeholder="4-Digit Code"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength="4"
              required
            />

            <button type="submit" className="login-btn">
              Verify & Login
            </button>

            <button
              type="button"
              onClick={() => setStep(1)}
              className="back-btn"
            >
              Change Email
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;