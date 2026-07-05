import "../styles/Dashboard.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config";
import TopNavbar from "../components/TopNavbar";

export default function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const username = user?.name || "User";

  const [images, setImages] = useState([]);
  const [history, setHistory] = useState([]);
  const [collections, setCollections] = useState([]);

  const [stats, setStats] = useState({
    totalImages: 0,
    totalCollections: 0,
    totalHistory: 0,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");

      const [imageResponse, historyResponse, collectionResponse] =
        await Promise.all([
          axios.get(`${API_URL}/images`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),

          axios.get(`${API_URL}/images/history`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),

          axios.get(`${API_URL}/collections`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

      const imageData = imageResponse.data;
      const historyData = historyResponse.data;
      const collectionData = collectionResponse.data;

      setImages(imageData);
      setHistory(historyData);
      setCollections(collectionData);

      setStats({
        totalImages: imageData.length,
        totalCollections: collectionData.length,
        totalHistory: historyData.length,
      });
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  const quickActions = [
    {
      title: "Generate Image",
      icon: "🎨",
      description: "Create AI images from prompts",
      route: "/imagegenerator",
    },
    {
      title: "Gallery",
      icon: "🖼️",
      description: "Browse all generated images",
      route: "/gallery",
    },
    {
      title: "Collections",
      icon: "📂",
      description: "Manage image collections",
      route: "/collections",
    },
    {
      title: "Prompt History",
      icon: "📝",
      description: "View previous prompts",
      route: "/history",
    },
  ];

  return (
    <>
      <TopNavbar title="Dashboard" />

      <div className="dashboard-page">
        <div className="dashboard-header">
          <div>
            <h1>Welcome back, {username} 👋</h1>
            <p>
              Manage your AI creations and access every feature
              from one place.
            </p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h2>{stats.totalImages}</h2>
            <p>Total Images</p>
          </div>

          <div className="stat-card">
            <h2>{stats.totalImages}</h2>
            <p>Gallery Images</p>
          </div>

          <div className="stat-card">
            <h2>{stats.totalCollections}</h2>
            <p>Collections</p>
          </div>

          <div className="stat-card">
            <h2>{stats.totalHistory}</h2>
            <p>Prompt History</p>
          </div>
        </div>

        <div className="section-title">
          <h2>Quick Actions</h2>
        </div>

        <div className="quick-grid">
          {quickActions.map((item, index) => (
            <div
              key={index}
              className="quick-card"
              onClick={() => navigate(item.route)}
            >
              <div className="quick-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Images</h2>

            <button
              className="view-btn"
              onClick={() => navigate("/gallery")}
            >
              View Gallery
            </button>
          </div>

          <div className="recent-images-grid">
            {images.length > 0 ? (
              images.slice(0, 4).map((image) => (
                <div className="recent-image-card" key={image._id}>
                  <img src={image.imageUrl} alt={image.prompt} />

                  <div className="image-overlay">
                    <p>
                      {image.prompt.length > 45
                        ? image.prompt.substring(0, 45) + "..."
                        : image.prompt}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-card">
                No Images Generated Yet
              </div>
            )}
          </div>
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Activity</h2>
          </div>

          <div className="activity-list">
            {history.length > 0 ? (
              history.slice(0, 5).map((item) => (
                <div className="activity-item" key={item._id}>
                  <div className="activity-dot"></div>

                  <div className="activity-content">
                    <h4>Generated Image</h4>

                    <p>
                      {item.prompt.length > 70
                        ? item.prompt.substring(0, 70) + "..."
                        : item.prompt}
                    </p>

                    <span>
                      {new Date(item.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-card">
                No Recent Activity
              </div>
            )}
          </div>
        </div>

        <div className="dashboard-footer">
          <p>Keep creating amazing AI artwork 🚀</p>
        </div>
      </div>
    </>
  );
}