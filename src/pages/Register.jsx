import "../styles/Register.css";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import API_URL from "../config";

export function Register() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (fullName.trim().length < 3) {
      newErrors.fullName = "Full name must be at least 3 characters long";
    } else if (!/^[A-Za-z\s]+$/.test(fullName.trim())) {
      newErrors.fullName = "Full name can only contain letters and spaces";
    }

    if (!username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/.test(password)
    ) {
      newErrors.password =
        "Password must contain at least 1 uppercase, 1 lowercase, 1 special character and be at least 6 characters long";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        const response = await axios.post(
          `${API_URL}/auth/register`,
          {
            name: fullName,
            username,
            email,
            password,
          }
        );

        console.log(response.data);
        alert("Registration Successful");
        navigate("/login");
      } catch (error) {
        console.error(error);
        alert(error.response?.data?.message || "Registration Failed");
      }
    }
  };

  return (
    <section className="register-page">
      <h3 className="register-title">
        Create your account and start generating amazing images!
      </h3>

      <form className="register-form" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input type="text" value={fullName} onChange={(e)=>setFullName(e.target.value)} placeholder="Enter your name"/>
        {errors.fullName && <p className="error-message">{errors.fullName}</p>}

        <label>Email</label>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter your email"/>
        {errors.email && <p className="error-message">{errors.email}</p>}

        <label>Username</label>
        <input type="text" value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="Choose a username"/>
        {errors.username && <p className="error-message">{errors.username}</p>}

        <label>Password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Create a password"/>
        {errors.password && <p className="error-message">{errors.password}</p>}

        <label>Confirm Password</label>
        <input type="password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} placeholder="Confirm password"/>
        {errors.confirmPassword && <p className="error-message">{errors.confirmPassword}</p>}

        <Button type="submit" text="Register" />

        <p>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </section>
  );
}

export default Register;
