import "../styles/ImageGenerator.css";
import axios from "axios";
import API_URL from "../config";

import Button from "../components/Button";
import Spinner from "../components/Spinner";
import Toast from "../components/Toast";
import SkeletonLoader from "../components/Skeleton";
import TopNavbar from "../components/TopNavbar";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ImageGenerator() {
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [refinePrompt, setRefinePrompt] = useState("");

  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Photorealistic");
  const [ratio, setRatio] = useState("1:1");
  const [numImages, setNumImages] = useState(1);

  useEffect(() => {
    const savedPrompt = localStorage.getItem("selectedPrompt");
    if (savedPrompt) {
      setPrompt(savedPrompt);
      localStorage.removeItem("selectedPrompt");
    }
  }, []);

  const navigate = useNavigate();

  const handleGenerate = async () => {
    try {
      if (!prompt.trim()) {
        alert("Please enter a prompt");
        return;
      }

      setLoading(true);
      const token = localStorage.getItem("token");

      const response = await axios.post(
        `${API_URL}/images/generate`,
        { prompt, style, ratio, numImages },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const generatedImage = response.data.images[0];

      setSelectedImage({
        image: `data:${generatedImage.mimeType};base64,${generatedImage.image}`,
        title: "Generated Image",
      });

      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } catch (error) {
      alert(error?.response?.data?.message || "Image generation failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRefine = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        `${API_URL}/images/refine`,
        {
          originalPrompt: prompt,
          refinementPrompt: refinePrompt,
          style,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const refined = response.data.images[0];

      setSelectedImage({
        image: `data:${refined.mimeType};base64,${refined.image}`,
        title: "Refined Image",
      });

      setRefinePrompt("");
    } catch (error) {
      alert(error?.response?.data?.message || "Refinement failed");
    }
  };

  const saveImage = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `${API_URL}/images/save`,
        {
          imageUrl: selectedImage.image,
          prompt,
          style,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Image saved successfully.");
    } catch (error) {
      alert(error?.response?.data?.message || "Failed to save image");
    }
  };

  return (
    <>
      <TopNavbar title="Image Generator" />
      <div className="generator-container">
        <section className="image-generator-page">
          <h1>Generate your images</h1>

          <textarea
            className="image-description-input"
            placeholder="Describe the image you want to create..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <div className="options-row">
            <div className="options">
              <label>Select Style</label>
              <select value={style} onChange={(e) => setStyle(e.target.value)}>
                <option>Photorealistic</option>
                <option>Anime</option>
                <option>Cartoon</option>
                <option>Oil Painting</option>
              </select>
            </div>

            <div className="options">
              <label>Select Ratio</label>
              <select value={ratio} onChange={(e) => setRatio(e.target.value)}>
                <option>1:1</option>
                <option>16:9</option>
                <option>9:16</option>
              </select>
            </div>

            <div className="options">
              <label>No. of Images</label>
              <select value={numImages} onChange={(e)=>setNumImages(Number(e.target.value))}>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
              </select>
            </div>
          </div>

          <div className="btn">
            <button className="generate-btn" onClick={handleGenerate}>Generate Image</button>
            <button className="generate-btn" onClick={()=>navigate("/gallery")}>View Gallery</button>
          </div>

          {loading && <Spinner />}
          {loading && <SkeletonLoader />}
          {showToast && <Toast />}
        </section>

        {selectedImage && (
          <div className="modal-background" onClick={()=>setSelectedImage(null)}>
            <div className="modal-box" onClick={(e)=>e.stopPropagation()}>
              <button className="close-btn" onClick={()=>setSelectedImage(null)}>×</button>
              <img src={selectedImage.image} alt="" className="preview-image" />
              <h2 className="modal-title">{selectedImage.title}</h2>

              <div style={{display:"flex",gap:"10px",marginBottom:"10px"}}>
                <button className="refine-btn" onClick={handleRefine}>Refine Image</button>
                <button className="refine-btn" onClick={saveImage}>Save To Gallery</button>
              </div>

              <textarea
                placeholder="Improve your prompt..."
                value={refinePrompt}
                onChange={(e)=>setRefinePrompt(e.target.value)}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default ImageGenerator;
