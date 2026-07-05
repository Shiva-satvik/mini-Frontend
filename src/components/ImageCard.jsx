import "../styles/ImageCard.css";

export function ImageCard({
  image,
  title,
  onView,
  onAdd,
  onDownload,
}) {
  return (
    <div className="image-card">
      <img
        src={image}
        alt={title}
        className="card-image"
      />

      <h3>{title}</h3>

      <button
        className="card-button"
        onClick={onView}
      >
        View
      </button>

      <button
        className="card-button"
        onClick={onDownload}
      >
        Download
      </button>

      <button className="card-button">
        Delete
      </button>

      <button
        className="card-button"
        onClick={onAdd}
      >
        Create new collections
      </button>
    </div>
  );
}

export default ImageCard;