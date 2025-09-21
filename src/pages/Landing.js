import React from "react";
import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="landing">
      <h1>🌍 Gamified Environmental Education</h1>
      <p>Learn, Play & Save the Planet with Quizzes, Challenges & Rewards!</p>
      <Link to="/login">
        <button className="btn">Get Started</button>
      </Link>
    </div>
  );
}

export default Landing;
