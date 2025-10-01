import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const ShowTimingPage = () => {
  const { movieId, theatreName } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const theatre = state?.theatre;
  if (!theatre) return <p className="text-center mt-10">No theatre selected.</p>;

  const handleTimingClick = (time) => {
    navigate(`/seatselection/${movieId}/${theatreName}/${time}`, {
      state: { theatre, time },
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{theatreName}</h1>
      <h2 className="text-lg mb-2">Select a showtime:</h2>
      <div className="flex flex-wrap gap-3">
        {theatre.timings.map((time, idx) => (
          <button
            key={idx}
            onClick={() => handleTimingClick(time)}
            className="px-4 py-2 rounded-lg border bg-white hover:bg-blue-100"
          >
            {time}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ShowTimingPage;
