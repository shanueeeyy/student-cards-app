import React from 'react';
import './StudentCard.css'; 

const StudentCard = (props) => { 
  const { name, course, score, status, profilePic } = props;

  const displayImage = profilePic || "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y";

  const displayScore = (score === null || score === undefined) ? "N/A" : score;

  const displayStatus = (status === "" || status === null || status === undefined) ? "Not Updated" : status;

  const getBorderColor = () => {
    if (score === null || score === undefined) return 'gray'; 
    if (score >= 90) return 'green'; 
    if (score >= 75) return 'blue'; 
    return 'orange';
  };

  const cardStyle = {
    border: `3px solid ${getBorderColor()}`, 
    borderRadius: '10px',
    padding: '20px',
    width: '250px',
    textAlign: 'center',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    backgroundColor: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px'
  };

  return (
    <div className="student-card" style={cardStyle}>
      {/* Profile Picture */}
      <img 
        src={displayImage} 
        alt={`${name}'s profile`} 
        style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover' }}
      />

      {/* Name: Largest Text [cite: 52] */}
      <h2 style={{ margin: '10px 0 5px', fontSize: '1.5rem', color: '#333' }}>{name}</h2>

      {/* Course: Medium Text [cite: 54] */}
      <h4 style={{ margin: '0', color: '#555', fontWeight: 'normal' }}>{course}</h4>

      {/* Score and Status */}
      <div style={{ marginTop: '10px', width: '100%' }}>
        <p style={{ margin: '5px 0', fontWeight: 'bold' }}>
          Score: <span style={{ color: getBorderColor() }}>{displayScore}</span>
        </p>
        <p style={{ margin: '5px 0', fontStyle: 'italic' }}>
          Status: {displayStatus}
        </p>
      </div>
    </div>
  );
};

export default StudentCard;