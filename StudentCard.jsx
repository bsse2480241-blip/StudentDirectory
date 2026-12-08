
import { useState } from "react";

function StudentCard(props) {
  const [showDetails, setShowDetails] = useState(false);
  const [views, setViews] = useState(0);

  function handleView() {
    setViews(views + 1);
    setShowDetails(true);
  }

  function handleToggle() {
    setShowDetails(!showDetails);
  }

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={props.image}
        className="card-img-top"
        alt={props.name}
        style={{ height: "200px", objectFit: "cover" }}
      />

      <div className="card-body">
        <h5 className="card-title">{props.name}</h5>

        <p className="card-text">
          <strong>Roll No:</strong> {props.id}
        </p>

        <p className="card-text">
          <strong>Department:</strong> {props.major}
        </p>

        <button
          className="btn btn-primary me-2"
          onClick={handleView}
        >
          View Profile
        </button>

        <button
          className="btn btn-outline-primary"
          onClick={handleToggle}
        >
          {showDetails ? "Hide Details" : "Show Details"}
        </button>

        {showDetails && (
          <div className="mt-3">
            <p><strong>Year:</strong> {props.year}</p>
            <p><strong>GPA:</strong> {props.gpa}</p>
            <p><strong>Profile Views:</strong> {views}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentCard;
