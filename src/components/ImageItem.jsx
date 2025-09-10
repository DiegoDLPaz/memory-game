import "../style/ImageItem.css";

function ImageItem({ image, onClick }) {
  return (
    <div id="image-container" onClick={onClick}>
      <img
        src={image.download_url}
        alt={`Image by ${image.author}`}
        width="300"
        height="250"
      />
      <h2>Author: {image.author}</h2>
    </div>
  );
}

export default ImageItem;
