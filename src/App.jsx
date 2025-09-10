import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import ImageItem from "./components/ImageItem";
import ModalMessage from "./components/ModalMessage";

function App() {
  const [images, setImages] = useState([]);
  const [imagesClicked, setImagesClicked] = useState([]);
  const [score, setScore] = useState(0);
  const [highscore, setHighScore] = useState(0);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    axios
      .get("https://picsum.photos/v2/list?page=5&limit=12")
      .then((response) => {
        setImages(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  function handleImageClick(image) {
    if (imagesClicked.includes(image.id)) {
      if (score > highscore) {
        setHighScore(score);
      }

      setImagesClicked([]);
      setScore(0);
      setShowModal(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    const shuffledImages = images.sort(() => Math.random() - 0.5);
    setImages(shuffledImages);

    setImagesClicked([...imagesClicked, image.id]);

    setScore(score + 1);
  }

  return (
    <>
      <div>
        <h1>Memory Game</h1>

        {showModal && (
          <ModalMessage
            message="Oops! You already clicked that image."
            onClose={() => setShowModal(false)}
          />
        )}

        <p>
          Get points by clicking on an image but don't click on any more than
          once!
        </p>

        <h2>Current Score: {score}</h2>
        <h2>Highest Score: {highscore}</h2>

        <div id="images-container">
          {images.map((image) => {
            return (
              <ImageItem
                key={image.id}
                image={image}
                onClick={() => handleImageClick(image)}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
