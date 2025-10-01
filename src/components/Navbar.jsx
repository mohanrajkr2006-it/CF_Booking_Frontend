import React from "react";
import { Navbar, Container } from "react-bootstrap";
import logo from "../assets/logo.png";
import SearchBar from "./SearchBar";

export default function AppNavbar({ onSearch }) {
  return (
    <Navbar expand="lg" variant="dark" fixed="top" className="px-4 py-2" style={{ backgroundColor: "#1a1a1a", zIndex: 1000 }}>
      <Container fluid className="d-flex justify-content-between align-items-center">
        {/* Logo in circular frame */}
        <div className="d-flex align-items-center">
          <img
            src={logo}
            alt="Cine Flow"
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              objectFit: "cover",
              marginRight: "10px",
              border: "2px solid #ffffff"
            }}
          />
          <span style={{ fontSize: "1.5rem", fontWeight: "600" }}>Cine Flow</span>
        </div>

        {/* Search bar at top-right */}
        <SearchBar onSearch={onSearch} />
      </Container>
    </Navbar>
  );
}
