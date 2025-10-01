// LanguagePage.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Form, Button } from "react-bootstrap";

export default function LanguagePage() {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [selectedLang, setSelectedLang] = useState("");
  const [city, setCity] = useState("");

  const cities = ["Chennai","Bangalore","Mumbai","Delhi","Hyderabad","Kolkata","Pune","Jaipur","Goa","Ahmedabad", /* add 50 cities */];
  const countries = ["USA","UK","France","Germany","Japan","Australia","Canada","Singapore", /* add 50 */];

  const handleSearch = () => {
    navigate(`/theatres/${movieId}?lang=${selectedLang}&city=${city}`);
  };

  return (
    <Container style={{ paddingTop:"6rem" }}>
      <h4>Select Language</h4>
      <Form.Select value={selectedLang} onChange={(e)=>setSelectedLang(e.target.value)} className="mb-3">
        <option value="">-- Select Language --</option>
        <option value="Tamil">Tamil</option>
        <option value="Malayalam">Malayalam</option>
        <option value="Kannada">Kannada</option>
        <option value="Telugu">Telugu</option>
        <option value="Hindi">Hindi</option>
        <option value="English">English</option>
      </Form.Select>

      {selectedLang && (
        <>
          <Form.Control
            type="text"
            placeholder="Type City or Country"
            value={city}
            onChange={(e)=>setCity(e.target.value)}
            className="mb-3"
            list="cities"
          />
          <datalist id="cities">
            {cities.concat(countries).map(c=>(
              <option key={c} value={c}/>
            ))}
          </datalist>

          <Button variant="primary" onClick={handleSearch}>Search Theatres</Button>
        </>
      )}
    </Container>
  );
}
