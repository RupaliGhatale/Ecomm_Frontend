import { useState } from "react";
import api from "../../service/axios";
import { useAuth } from "../../auth/AuthContext";
import "../../App.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/api/auth/login", {
        email: email,
        password: password,
      });

      login(res.data.token);
      setMessage("Login successful");

      setEmail("");
      setPassword("");

      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (error) {
      setMessage("Login failed. Invalid email or password");
    }
  };

  return (
    <div className="form-wrapper">
      <form className="auth-form" onSubmit={handleLogin}>
        <h2 className="form-title">Login</h2>

        {message && <p className="success-msg">{message}</p>}

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="btn-submit" type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
