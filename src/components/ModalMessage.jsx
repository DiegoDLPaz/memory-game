import React from "react";
import "../style/ModalMessage.css";

function ModalMessage({ message, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <p>{message}</p>
        <button onClick={onClose}>Continue Playing</button>
      </div>
    </div>
  );
}

export default ModalMessage;
