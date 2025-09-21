import React, { useEffect, useState } from "react";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Simulated API call
    const fetchProfile = async () => {
      const mockUser = {
        name: "Bhanu",
        email: "bhanu@example.com",
        badges: ["🌱 Eco Beginner", "♻️ Recycler", "🌍 Climate Hero"],
        progress: {
          climateQuiz: 80,
          recyclingChallenge: 60,
          biodiversityAR: 40,
          renewableGame: 70
        }
      };
      setTimeout(() => setUser(mockUser), 500); // fake delay
    };
    fetchProfile();
  }, []);

  if (!user) return <p>Loading profile...</p>;

  return (
    <div className="profile">
      <h2>👤 {user.name}'s Profile</h2>
      <p>Email: {user.email}</p>

      <h3>🏅 Badges</h3>
      <div className="badges">
        {user.badges.map((badge, index) => (
          <span key={index} className="badge">{badge}</span>
        ))}
      </div>

      <h3>📊 Progress</h3>
      <div className="progress-section">
        {Object.entries(user.progress).map(([module, percent], index) => (
          <div key={index} className="progress-bar">
            <label>{module}</label>
            <div className="bar">
              <div className="fill" style={{ width: `${percent}%` }}>
                {percent}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
