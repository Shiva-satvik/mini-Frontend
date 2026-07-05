import { useState } from "react";
import "../styles/Login.css";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../config";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/.test(
        password
      )
    ) {
      newErrors.password =
        "Password must contain at least 1 uppercase, 1 lowercase, 1 special character and be at least 6 characters long";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        const response = await axios.post(
          `${API_URL}/auth/login`,
          {
            email,
            password,
          }
        );

        localStorage.setItem("token", response.data.token);
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        alert("Login Successful");
        navigate("/dashboard");
      } catch (error) {
        console.error(error);

        alert(
          error.response?.data?.message ||
            "Login Failed"
        );
      }
    }
  };

  return (
    <div>
      <section className="login-page">
        <h1>Mini Creative Studio</h1>

        <h2>
          Welcome back! Please log in to access your creative space.
        </h2>

        <form className="login-form" onSubmit={handleSubmit}>
          <p>Email</p>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="error-message">{errors.email}</p>
          )}

          <p>Password</p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
          {errors.password && (
            <p className="error-message">{errors.password}</p>
          )}

          <Button type="submit" text="Login" />
        </form>
      </section>
    </div>
  );
}

export default Login;
