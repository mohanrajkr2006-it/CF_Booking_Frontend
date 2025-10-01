import React, { useState } from "react";
import SeatGrid from "../components/SeatGrid";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "react-bootstrap";

const SeatSelectionPage = () => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seatAudienceMap, setSeatAudienceMap] = useState({});
  const navigate = useNavigate();
  const location = useLocation();

  // Correct variable names from state
  const { theatre, time } = location.state || {};

  // Handle selecting/unselecting seats
  const handleSeatClick = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
      const updatedMap = { ...seatAudienceMap };
      delete updatedMap[seat];
      setSeatAudienceMap(updatedMap);
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  // Handle audience type selection per seat
  const handleAudienceChange = (seat, type) => {
    setSeatAudienceMap({ ...seatAudienceMap, [seat]: type });
  };

  // Handle booking button click
  const handleBooking = () => {
    const allSeatsHaveType = selectedSeats.every(
      (seat) => seatAudienceMap[seat]
    );
    if (!allSeatsHaveType) {
      alert("Please select audience type for all seats.");
      return;
    }

    navigate("/bookingconfirmation", {
      state: {
        theatre,
        time,
        selectedSeats,
        seatAudienceMap,
      },
    });
  };

  if (!theatre) return <p className="text-center mt-10 text-white">No theatre selected.</p>;

  return (
    <div className="p-6 flex flex-col items-center">
      {/* Theatre name and timing */}
      <h2 className="text-xl font-bold mb-4 text-white">
        {theatre?.name} – {time || "No timing selected"}
      </h2>

      {/* Seat Grid */}
      <div className="p-4 bg-gray-800 rounded-lg">
        <SeatGrid selectedSeats={selectedSeats} onSeatClick={handleSeatClick} />
      </div>

      {/* Audience selection per seat */}
      {selectedSeats.length > 0 && (
        <div className="mt-8 w-full max-w-md p-4 bg-gray-100 rounded-lg">
          <h4 className="mb-4 font-semibold text-white">
            Select Audience Type for Each Seat:
          </h4>
          {selectedSeats.map((seat) => (
            <div key={seat} className="mb-3 p-3 border rounded bg-white text-black">
              <strong>{seat}</strong>
              <div className="flex gap-4 mt-2">
                {["Adult", "Child", "Senior", "Ladies"].map((type) => (
                  <label key={type} className="flex items-center gap-1">
                    <input
                      type="radio"
                      name={seat}
                      value={type}
                      checked={seatAudienceMap[seat] === type}
                      onChange={() => handleAudienceChange(seat, type)}
                    />
                    {type}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Book button */}
      <Button
        type="button"
        variant="primary"
        onClick={handleBooking}
        disabled={selectedSeats.length === 0}
        className="px-6 py-2 rounded disabled:bg-blue-500 disabled:opacity-70 mt-6"
      >
        Book {selectedSeats.length > 0 && `(${selectedSeats.length})`}
      </Button>
    </div>
  );
};

export default SeatSelectionPage;
