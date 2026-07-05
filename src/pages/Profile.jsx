import { useEffect, useRef, useState } from "react";
import axios from "axios";
import API_URL from "../config";
import TopNavbar from "../components/TopNavbar";
import "../styles/Profile.css";

function Profile() {
  const fileInputRef = useRef(null);
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    createdAt: "",
    profileImage: "",
  });

  const [stats, setStats] = useState({
    generatedImages: 0,
    savedImages: 0,
    collections: 0,
    promptHistory: 0,
  });

  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    if (token) fetchProfile();
  }, [token]);

  const fetchProfile = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProfile(data.user);
      setStats(data.stats);
      setRecentActivity(data.recentActivity);
    } catch {
      alert("Failed to load profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleImageClick = () => fileInputRef.current.click();

  const uploadImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const form = new FormData();
    form.append("profileImage", file);

    const { data } = await axios.put(
      `${API_URL}/profile/upload`,
      form,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setProfile((p) => ({ ...p, profileImage: data.profileImage }));

    const user = JSON.parse(localStorage.getItem("user")) || {};
    user.profileImage = data.profileImage;
    localStorage.setItem("user", JSON.stringify(user));
    window.dispatchEvent(new Event("profileUpdated"));
  };

  const updateProfile = async () => {
    await axios.put(
      `${API_URL}/profile`,
      { name: profile.name },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const user = JSON.parse(localStorage.getItem("user")) || {};
    user.name = profile.name;
    localStorage.setItem("user", JSON.stringify(user));

    alert("Profile updated successfully.");
  };

  if (loading) {
    return (
      <>
        <TopNavbar title="My Profile" />
        <div className="profile-page"><h2>Loading Profile...</h2></div>
      </>
    );
  }

  return (
    <>
      <TopNavbar title="My Profile" />
      <div className="profile-page">
        <div className="profile-header">
          <div className="profile-image-section">
            <img
              className="profile-image"
              src={
                profile.profileImage
                  ? `${API_URL.replace("/api","")}/${profile.profileImage}`
                  : `https://ui-avatars.com/api/?name=${profile.name}&background=2563eb&color=fff&size=200`
              }
              alt="Profile"
              onClick={handleImageClick}
            />

            <button className="change-photo-btn" onClick={handleImageClick}>
              Change Photo
            </button>

            <input hidden ref={fileInputRef} type="file" accept="image/*" onChange={uploadImage}/>
          </div>

          <div className="profile-details">
            <h2>My Profile</h2>

            <label>Name</label>
            <input value={profile.name} onChange={(e)=>setProfile({...profile,name:e.target.value})}/>

            <label>Email</label>
            <input value={profile.email} disabled />

            <label>Member Since</label>
            <input value={profile.createdAt?new Date(profile.createdAt).toLocaleDateString():""} disabled/>

            <button className="save-profile-btn" onClick={updateProfile}>
              Save Changes
            </button>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card"><h1>{stats.generatedImages}</h1><p>Generated Images</p></div>
          <div className="stat-card"><h1>{stats.savedImages}</h1><p>Saved Images</p></div>
          <div className="stat-card"><h1>{stats.collections}</h1><p>Collections</p></div>
          <div className="stat-card"><h1>{stats.promptHistory}</h1><p>Prompt History</p></div>
        </div>

        <div className="activity-section">
          <h2>Recent Activity</h2>

          {recentActivity.length===0 ? <p>No Recent Activity</p> :
            recentActivity.map((item)=>(
              <div className="activity-card" key={item.id}>
                <img
                  className="activity-image"
                  src={item.imageUrl.startsWith("http")?item.imageUrl:`${API_URL.replace("/api","")}/${item.imageUrl}`}
                  alt={item.prompt}
                />
                <div className="activity-info">
                  <h4>{item.prompt}</h4>
                  <p><strong>Style:</strong> {item.style}</p>
                  <small>{new Date(item.createdAt).toLocaleString()}</small>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </>
  );
}

export default Profile;
