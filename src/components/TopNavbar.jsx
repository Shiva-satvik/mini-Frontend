import "./TopNavbar.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const API = "http://localhost:5000";

function TopNavbar({ title = "" }) {
  const navigate = useNavigate();

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || {}
  );

  useEffect(() => {
    const updateUser = () => {
      setUser(
        JSON.parse(localStorage.getItem("user")) || {}
      );
    };

    window.addEventListener(
      "profileUpdated",
      updateUser
    );

    window.addEventListener(
      "storage",
      updateUser
    );

    return () => {
      window.removeEventListener(
        "profileUpdated",
        updateUser
      );

      window.removeEventListener(
        "storage",
        updateUser
      );
    };
  }, []);

  return (
    <header className="top-navbar">

      <div className="top-navbar-left">
        <h1>{title}</h1>
      </div>

      <div
        className="profile-container"
        onClick={() => navigate("/profile")}
      >
        <div className="profile-avatar">

          {user?.profileImage ? (
            <img
              src={`${API}/${user.profileImage}?t=${Date.now()}`}
              alt="Profile"
              className="navbar-profile-image"
            />
          ) : (
            user?.name
              ? user.name.charAt(0).toUpperCase()
              : "U"
          )}

        </div>

        <div className="profile-details">

          <span className="profile-name">
            {user?.name || "User"}
          </span>

          <span className="profile-email">
            {user?.email || "user@email.com"}
          </span>

        </div>

        

      </div>

    </header>
  );
}

export default TopNavbar;
