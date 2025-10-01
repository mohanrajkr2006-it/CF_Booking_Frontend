import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

export default function TheatrePage() {
  const navigate = useNavigate();
  const { movieId } = useParams(); // get movieId from URL

  const theatres = Array.from({ length: 50 }, (_, i) => ({
    name: `Theatre${i + 1}`,
    format: ["IMAX", "Dolby", "3DX", "4DX", "PLF", "2D"][i % 6],
    occupancy: Math.floor(Math.random() * 100),
    timings: ["10:00 AM", "1:00 PM", "4:00 PM", "7:00 PM", "10:00 PM"],
  }));

  const getColor = (occ) =>
    occ >= 100 ? "#ffcccc" : occ >= 60 ? "#ffff99" : "#ffffff";

  const handleSelectTheatre = (theatre) => {
    navigate(`/showtiming/${movieId}/${theatre.name}`, { state: { theatre } });
  };

  return (
    <Container style={{ paddingTop: "6rem" }}>
      <Row>
        {theatres.map((t) => (
          <Col md={4} className="mb-3" key={t.name}>
            <Card style={{ backgroundColor: getColor(t.occupancy) }}>
              <Card.Body>
                <Card.Title>{t.name}</Card.Title>
                <Card.Text>Format: {t.format}</Card.Text>
                <Card.Text>Occupancy: {t.occupancy}%</Card.Text>
                <Button
                  variant="primary"
                  onClick={() => handleSelectTheatre(t)}
                >
                  Select
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
