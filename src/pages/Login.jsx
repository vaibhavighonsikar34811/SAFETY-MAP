import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="loginPage">

      <div className="leftSection">

        <div className="shield">
          🛡️
        </div>

        <h1 className="brandTitle">
          Women <br />
          Safety App
        </h1>

        <p className="tagline">
          SAFETY AT YOUR FINGERTIPS
        </p>

        <div className="coverage">
          <h2>24/7</h2>
          <p>Emergency response coverage</p>
        </div>

        <div className="features">
          <p>• Real-time safety map</p>
          <p>• SOS emergency alerts</p>
          <p>• Incident reporting</p>
          <p>• Nearby police stations</p>
        </div>

      </div>

      <div className="rightSection">

        <div className="formBox">

          <h1>Welcome back</h1>

          <p>
            Sign in to access your safety dashboard
          </p>

          <label>EMAIL ADDRESS</label>

          <input
            type="email"
            placeholder="you@example.com"
          />

          <label>PASSWORD</label>

          <input
            type="password"
            placeholder="••••••••"
          />

          <span className="forgot">
            Forgot password?
          </span>

          <button
            className="loginBtn"
            onClick={handleLogin}
          >
            Sign in securely
          </button>

          <div className="divider">
            OR
          </div>

          <button className="sosBtn">
            ⚠ Quick SOS — no login needed
          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;