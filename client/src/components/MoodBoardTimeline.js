import React, { useState } from 'react';
import MoodBoardCard from './MoodBoardCard';

const MoodBoardTimeline = ({ moodboards }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Group moodboards by month
  const groupByMonth = (boards) => {
    const groups = {};
    
    boards.forEach(board => {
      const date = new Date(board.date);
      const monthYear = date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long' 
      });
      
      if (!groups[monthYear]) {
        groups[monthYear] = [];
      }
      groups[monthYear].push(board);
    });
    
    return groups;
  };

  // Filter and sort moodboards
  const filteredAndSorted = moodboards
    .filter(board => {
      if (filter === 'all') return true;
      // Add more filters here if needed
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.date) - new Date(a.date);
      } else {
        return new Date(a.date) - new Date(b.date);
      }
    });

  const groupedMoodboards = groupByMonth(filteredAndSorted);

  return (
    <div className="timeline-container">
      <div className="timeline-controls">
        <div className="filter-controls">
          <label>Sort by:</label>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      <div className="timeline">
        {Object.entries(groupedMoodboards).map(([monthYear, boards]) => (
          <div key={monthYear} className="timeline-month">
            <h3 className="timeline-month-title">{monthYear}</h3>
            <div className="timeline-cards">
              {boards.map((moodboard) => (
                <MoodBoardCard 
                  key={moodboard._id} 
                  moodboard={moodboard}
                  className="timeline-card"
                />
              ))}
            </div>
          </div>
        ))}
        
        {filteredAndSorted.length === 0 && (
          <div className="empty-timeline">
            <p>No moodboards found. Create your first one!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MoodBoardTimeline;