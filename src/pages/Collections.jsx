import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config";
import TopNavbar from "../components/TopNavbar";
import "../styles/Collections.css";

export default function Collections() {
  const [collections, setCollections] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [collectionName, setCollectionName] = useState("");
  const [selectedCollection, setSelectedCollection] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchCollections();
  }, []);

  const fetchCollections = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/collections`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCollections(data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleCreateCollection = async () => {
    const name = collectionName.trim();

    if (!name) return alert("Collection name is required.");
    if (name.length < 3) return alert("Collection name must be at least 3 characters.");
    if (name.length > 30) return alert("Collection name cannot exceed 30 characters.");
    if (/^\d+$/.test(name)) return alert("Collection name cannot contain only numbers.");
    if (/^[^a-zA-Z0-9]+$/.test(name)) return alert("Collection name cannot contain only special characters.");
    if (!/^[A-Za-z0-9 ]+$/.test(name))
      return alert("Collection name can contain only letters, numbers and spaces.");

    try {
      await axios.post(
        `${API_URL}/collections`,
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchCollections();
      setCollectionName("");
      setShowCreateModal(false);
    } catch (err) {
      alert(err.response?.data?.message || "Unable to create collection.");
    }
  };

  const deleteCollection = async (id) => {
    if (!window.confirm("Delete this collection?")) return;

    try {
      await axios.delete(`${API_URL}/collections/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchCollections();
      setSelectedCollection(null);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <TopNavbar title="Collections" />

      <div className="collections-content">
        <div>
          <h1 className="heading">View your Collections here!!!</h1>

          <button
            className="create-btn"
            onClick={() => setShowCreateModal(true)}
          >
            + Create Collection
          </button>
        </div>

        <div className="collections-grid">
          {collections.map((collection) => (
            <div
              key={collection._id}
              className="collection-card"
              onClick={() => setSelectedCollection(collection)}
            >
              <h2>{collection.name}</h2>
              <p>{collection.images.length} Images</p>
            </div>
          ))}
        </div>

        {showCreateModal && (
          <div
            className="modal-background"
            onClick={() => setShowCreateModal(false)}
          >
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <h2>Create Collection</h2>

              <input
                type="text"
                placeholder="Collection Name"
                value={collectionName}
                onChange={(e) => setCollectionName(e.target.value)}
              />

              <button className="collections-btns" onClick={handleCreateCollection}>
                Create
              </button>

              <button
                className="collections-btns"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {selectedCollection && (
          <div
            className="modal-background"
            onClick={() => setSelectedCollection(null)}
          >
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <h2>{selectedCollection.name}</h2>

              {selectedCollection.images.length === 0 ? (
                <p>No images in collection.</p>
              ) : (
                <div className="gallery-grid">
                  {selectedCollection.images.map((image) => (
                    <img
                      key={image._id}
                      src={image.imageUrl}
                      alt=""
                      width="200"
                    />
                  ))}
                </div>
              )}

              <div className="modal-actions">
                <button
                  className="collections-btns2"
                  onClick={() => setSelectedCollection(null)}
                >
                  Close
                </button>

                <button
                  className="collections-btns2"
                  onClick={() => deleteCollection(selectedCollection._id)}
                >
                  Delete Collection
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
