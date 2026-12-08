import React from "react";

function Spinner() {
  return (
    <div className="spinner-grow text-dark d-flex justify-content-center" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
  );
}

export default Spinner;