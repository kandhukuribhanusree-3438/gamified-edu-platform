import React, { useEffect, useState } from "react";

const Leaderboard = () => {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    // Simulated API call (can replace with real backend later)
    const fetchData = async () => {
      const mockData = [
        { name: "Aarav", points: 1200 },
        { name: "Priya", points: 1050 },
        { name: "Ravi", points: 980 },
        { name: "Sneha", points: 870 },
        { name: "Kiran", points: 750 }
      ];
      setTimeout(() => setPlayers(mockData), 500); // fake delay
    };
    fetchData();
  }, []);

  return (
    <div className="leaderboard">
      <h2>🏆 Leaderboard</h2>
      {players.length === 0 ? (
        <p>Loading leaderboard...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Player</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {players.map((p, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{p.name}</td>
                <td>{p.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Leaderboard;
