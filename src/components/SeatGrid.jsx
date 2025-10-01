import React from "react";

const SeatGrid = ({ selectedSeats, onSeatClick }) => {
  // Pre-selected seats (already booked)
  const preSelectedSeats = [
    "C0-0-0",
    "C0-0-1",
    "C1-1-5",
    "L10-1",
    "R12-2",
  ];

  const toggleSeat = (id) => {
    // Do nothing if seat is pre-selected
    if (preSelectedSeats.includes(id)) return;

    onSeatClick(id); // Use the parent handler
  };

  const createSeat = (id) => {
    let seatClass = "seat";
    if (preSelectedSeats.includes(id)) seatClass += " pre-selected";
    else if (selectedSeats.includes(id)) seatClass += " selected";

    return <div key={id} className={seatClass} onClick={() => toggleSeat(id)} />;
  };

  const createEmptySeat = (id) => <div key={id} className="empty-seat" />;

  return (
    <>
      <style>{`
        body {
          background-color: #111;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          min-height: 100vh;
          margin: 0;
          padding-top: 30px;
        }

        .theatre {
          display: flex;
          align-items: flex-start;
          gap: 20px;
        }

        .screen {
          width: 680px;
          height: 30px;
          background-color: #ccc;
          color: #111;
          text-align: center;
          line-height: 30px;
          font-weight: bold;
          border-radius: 40% / 100%;
          margin: 0 auto 20px auto;
          box-shadow: 0 0 10px #888;
        }

        .side-column {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 6px 6px;
        }

        .center {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .seat-row {
          display: flex;
          gap: 6px;
          justify-content: center;
        }

        .seat {
          width: 30px;
          height: 30px;
          background-color: #e63946;
          border-radius: 3px;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .seat:hover {
          background-color: #ff6b6b;
        }

        .selected {
          background-color: #2a9d8f !important; /* green */
        }

        .pre-selected {
          background-color: #6c757d !important; /* grey */
          cursor: not-allowed;
        }

        .empty-seat {
          width: 22px;
          height: 22px;
          background-color: transparent;
        }
      `}</style>

      <div className="theatre">
        {/* Left side */}
        <div className="side-column">
          {Array.from({ length: 23 }).map((_, i) =>
            Array.from({ length: 4 }).map((_, col) =>
              i < 5
                ? createEmptySeat(`L${i}-${col}`)
                : createSeat(`L${i}-${col}`)
            )
          )}
        </div>

        {/* Center section */}
        <div className="center">
          <div className="screen">SCREEN</div>
          {[1, 2, 5, 2, 3].map((rows, blockIndex) => (
            <React.Fragment key={blockIndex}>
              {Array.from({ length: rows }).map((_, r) => (
                <div key={r} className="seat-row">
                  {Array.from({ length: 20 }).map((_, i) =>
                    createSeat(`C${blockIndex}-${r}-${i}`)
                  )}
                </div>
              ))}
              {blockIndex !== 4 && <div style={{ height: "16px" }} />}
            </React.Fragment>
          ))}
        </div>

        {/* Right side */}
        <div className="side-column">
          {Array.from({ length: 23 }).map((_, i) =>
            Array.from({ length: 4 }).map((_, col) =>
              i < 5
                ? createEmptySeat(`R${i}-${col}`)
                : createSeat(`R${i}-${col}`)
            )
          )}
        </div>
      </div>
    </>
  );
};

export default SeatGrid;
