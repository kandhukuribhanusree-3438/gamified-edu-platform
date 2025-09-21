import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="not-found">
      <h2>404 - Page Not Found</h2>
      <p>Oops! This page doesn’t exist.</p>
      <Link to="/">
        <button className="btn">Go Home</button>
      </Link>
    </div>
  );
};

export default NotFound;
