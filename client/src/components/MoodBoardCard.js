import React from 'react';

const MoodBoardCard = ({ moodboard, isToday = false }) => {
  const cardStyle = {
    backgroundColor: moodboard.colorTheme + '20', // Add transparency
    borderLeft: `4px solid ${moodboard.colorTheme}`
  };

  return (
    <div className={`moodboard-card ${isToday ? 'today' : ''}`} style={cardStyle}>
      <div className="moodboard-header">
        <div className="emojis">
          {moodboard.emojis.map((emoji, index) => (
            <span key={index} className="emoji">{emoji}</span>
          ))}
        </div>
        <span className="date">
          {new Date(moodboard.date).toLocaleDateString()}
          {isToday && ' (Today)'}
        </span>
      </div>
      
      <div className="moodboard-image">
        <img 
          src={moodboard.imageUrl} 
          alt="Mood visual" 
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x200?text=Image+Not+Found';
          }}
        />
      </div>
      
      <div className="moodboard-note">
        <p>{moodboard.note}</p>
      </div>
      
      <div className="color-theme">
        <span 
          className="color-dot" 
          style={{ backgroundColor: moodboard.colorTheme }}
        ></span>
        {moodboard.colorTheme}
      </div>
    </div>
  );
};

export default MoodBoardCard;