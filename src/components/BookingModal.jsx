import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

export default function BookingModal({ show, onClose, movie }) {
  const [seats, setSeats] = useState(1);

  if (!movie) return null;

  const handleBook = () => {
    alert(`Booked ${seats} seats for ${movie.name}`);
    onClose();
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{movie.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>Genre: {movie.genre.join(", ")}</p>
        <p>Language: {movie.language.join(", ")}</p>
        <p>Rating: ⭐ {movie.rating} | ❤️ {movie.likes}</p>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Number of Seats</Form.Label>
            <Form.Control type="number" min="1" value={seats} onChange={(e) => setSeats(e.target.value)}/>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>Close</Button>
        <Button variant="primary" onClick={handleBook}>Book</Button>
      </Modal.Footer>
    </Modal>
  );
}
