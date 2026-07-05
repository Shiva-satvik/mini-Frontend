import { NavLink, useNavigate } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const closeSidebar = () => {
    if (window.innerWidth <= 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <button
          className="close-btn"
          onClick={() => setIsOpen(false)}
        >
          ✕
        </button>

        {/* Logo */}
        <div className="logo">
          <div className="logo-icon">✦</div>
          <span>
            Mini
           
            Creative Studio
          </span>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">

          <NavLink
            to="/dashboard"
            onClick={closeSidebar}
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/imagegenerator"
            onClick={closeSidebar}
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            Generate
          </NavLink>

          <NavLink
            to="/gallery"
            onClick={closeSidebar}
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            Gallery
          </NavLink>

          <NavLink
            to="/collections"
            onClick={closeSidebar}
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            Collections
          </NavLink>

          <NavLink
            to="/history"
            onClick={closeSidebar}
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            History
          </NavLink>

          {/* NEW PROFILE LINK */}
          <NavLink
            to="/profile"
            onClick={closeSidebar}
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            Profile
          </NavLink>

        </nav>

        {/* Logout */}
        <button
          className="logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {isOpen && (
        <div
          className="overlay"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

export default Sidebar;