import React from "react";

function GameCard({ title, desc }) {
  return (
    <div className="game-card">
      <h3>{title}</h3>
      <p>{desc}</p>
      <button className="btn">Play Now</button>
    </div>
  );
}

export default GameCard;
