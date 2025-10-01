import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import MovieCard from "../components/MovieCard";
import BookingModal from "../components/BookingModal";
import AppNavbar from "../components/Navbar";
import mockMovies from "../mockData/mockMovies.js";

export default function TicketBookingPage() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Instead of axios, use mock data
    const sorted = mockMovies.sort((a, b) => {
      const priorityA = a.language.includes("Tamil") || a.language.includes("Hindi") ? 1 : 2;
      const priorityB = b.language.includes("Tamil") || b.language.includes("Hindi") ? 1 : 2;
      if (priorityA !== priorityB) return priorityA - priorityB;
      return b.rating - a.rating;
    });
    setMovies(sorted);
    setFilteredMovies(sorted);
  }, []);

  const handleSearch = (query) => {
    const filtered = movies.filter(m => m.name.toLowerCase().includes(query.toLowerCase()));
    setFilteredMovies(filtered);
  };

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setShowModal(true);
  };

  // Split into sets of 4
  const movieSets = [];
  for (let i = 0; i < filteredMovies.length; i += 4) {
    movieSets.push(filteredMovies.slice(i, i + 4));
  }

  return (
    <>
      <AppNavbar onSearch={handleSearch} />
      <Container fluid style={{ padding: "2rem", paddingTop: "6rem" }}>
        <h2 className="mb-4">🎬 Top Rated Movies</h2>

        {movieSets.map((set, idx) => (
          <Row key={idx} className="mb-4">
            {set.map(movie => (
              <Col md={3} sm={6} xs={12} key={movie._id} className="mb-4">
                <MovieCard movie={movie} onClick={handleMovieClick}/>
              </Col>
            ))}
          </Row>
        ))}
      </Container>

      <BookingModal show={showModal} onClose={() => setShowModal(false)} movie={selectedMovie}/>
    </>
  );
}
