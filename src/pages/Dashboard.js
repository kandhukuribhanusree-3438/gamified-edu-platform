import React from "react";
import GameCard from "../components/GameCard";

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Welcome to Your Eco Dashboard 🌱</h2>
      <div className="card-container">
        <GameCard title="Climate Quiz" desc="Test your knowledge about climate change" />
        <GameCard title="Recycling Challenge" desc="Play & learn how to recycle" />
        <GameCard title="Biodiversity AR" desc="Explore nature using AR" />
        <GameCard title="Renewable Energy Game" desc="Discover solar & wind energy" />
      </div>
    </div>
  );
}

export default Dashboard;
