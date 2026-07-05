import ImageCard from "../components/ImageCard";
import TopNavbar from "../components/TopNavbar";
import "../styles/Gallery.css";

import { useState, useEffect } from "react";
import axios from "axios";
import API_URL from "../config";

export function Gallery() {
  const [collections, setCollections] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState("");
  const [newCollectionName, setNewCollectionName] = useState("");
  const [imageToAdd, setImageToAdd] = useState(null);
  const [images, setImages] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("Newest");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("collections")) || [];
    setCollections(saved);
    if (saved.length > 0) setSelectedCollection(saved[0].name);
    fetchImages();
  }, []);

  const createCollection = () => {
    if (!newCollectionName.trim()) return;

    const newCollection = {
      id: Date.now(),
      name: newCollectionName,
      images: [],
    };

    const updated = [...collections, newCollection];
    setCollections(updated);
    localStorage.setItem("collections", JSON.stringify(updated));
    setSelectedCollection(newCollection.name);
    setNewCollectionName("");
  };

  const fetchImages = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.get(`${API_URL}/images`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setImages(res.data);
  };

  const deleteImage = async (id) => {
    const token = localStorage.getItem("token");
    await axios.delete(`${API_URL}/images/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchImages();
  };

  const downloadImage = async (url) => {
    const r = await fetch(url);
    const blob = await r.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `image-${Date.now()}.png`;
    a.click();
  };

  const addToCollection = (image, title, name) => {
    const saved = JSON.parse(localStorage.getItem("collections")) || [];
    const updated = saved.map((c) =>
      c.name === name ? { ...c, images: [...c.images, { image, title }] } : c
    );
    localStorage.setItem("collections", JSON.stringify(updated));
    setCollections(updated);
    alert(`Added to ${name}`);
  };

  const filteredImages = images
    .filter((img) => img.prompt.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sortOrder === "Newest"
        ? new Date(b.createdAt) - new Date(a.createdAt)
        : new Date(a.createdAt) - new Date(b.createdAt)
    );

  return (
    <>
      <TopNavbar title="Gallery" />
      <div className="gallery-page">
        <h1>My Gallery</h1>
        <p>Browse, search and organize all your AI-generated artwork.</p>

        <div className="gallery">
          <input
            type="text"
            className="search-input"
            placeholder="Search your gallery..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select className="filter-select">
            <option>All</option>
            <option>Favorites</option>
            <option>Saved</option>
          </select>

          <select
            className="sort-select"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option>Newest</option>
            <option>Oldest</option>
          </select>
        </div>

        <div className="gallery-grid">
          {filteredImages.map((img) => (
            <ImageCard
              key={img._id}
              image={img.imageUrl}
              title={img.prompt}
              onDownload={() => downloadImage(img.imageUrl)}
              onAdd={() => {
                setImageToAdd({ image: img.imageUrl, title: img.prompt });
                setShowCollectionModal(true);
              }}
              onView={() =>
                setSelectedImage({
                  _id: img._id,
                  image: img.imageUrl,
                  title: img.prompt,
                })
              }
            />
          ))}
        </div>

        {selectedImage && (
          <div className="modal-background" onClick={() => setSelectedImage(null)}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setSelectedImage(null)}>
                X
              </button>
              <img src={selectedImage.image} alt="" className="preview-image" />
              <h2 className="modal-title">{selectedImage.title}</h2>
              <div className="modal-actions">
                <button onClick={() => downloadImage(selectedImage.image)}>
                  Download
                </button>
                <button
                  onClick={() => {
                    deleteImage(selectedImage._id);
                    setSelectedImage(null);
                  }}
                >
                  Delete
                </button>
                <button>Refine Image</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Gallery;
