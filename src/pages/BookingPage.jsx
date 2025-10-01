// BookingPage.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Button, Card, ProgressBar } from "react-bootstrap";
import mockMovies from "../mockData/mockMovies";

export default function BookingPage() {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const movie = mockMovies.find(m => m._id === movieId);

  const [vote, setVote] = useState("");

  const handleBook = () => {
    navigate(`/language/${movieId}`);
  };

  return (
    <Container fluid style={{ paddingTop: "6rem" }}>
      <Row>
        {/* Left Half */}
        <Col md={6}>
          <Card className="bg-dark text-white mb-3">
            <Card.Img variant="top" src={movie.poster_url} height="400px" style={{ objectFit: "cover" }}/>
            <Card.Body>
              <Card.Title>{movie.name}</Card.Title>
              <Card.Text>
                <strong>Description:</strong> {movie.description || "Lorem ipsum dolor sit amet."}<br/>
                <strong>Likes:</strong> {movie.likes || 0} ❤️ <br/>
                <strong>Rating:</strong> {movie.rating || 0} ⭐ <br/>
                <strong>Cast:</strong> {movie.cast?.join(", ") || "N/A"}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Half */}
        <Col md={6}>
          <h5>Vote / Rating</h5>
          <div className="mb-3">
            {["Blockbuster","Hit","Average","Flop"].map(v => (
              <Button
                key={v}
                variant={vote === v ? "success" : "secondary"}
                className="me-2 mb-2"
                onClick={()=>setVote(v)}
              >
                {v}
              </Button>
            ))}
          </div>

          <Button variant="primary" onClick={handleBook}>Book Tickets</Button>
        </Col>
      </Row>
    </Container>
  );
}
