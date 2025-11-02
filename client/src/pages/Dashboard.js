// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../context/AuthContext';
// import EnhancedMoodBoardForm from '../components/EnhancedMoodBoardForm';
// import MoodBoardTimeline from '../components/MoodBoardTimeline';
// import MoodBoardCard from '../components/MoodBoardCard';
// import axios from 'axios';

// const Dashboard = () => {
//   const [todayMoodBoard, setTodayMoodBoard] = useState(null);
//   const [moodBoards, setMoodBoards] = useState([]);
//   const [showForm, setShowForm] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [view, setView] = useState('today'); // 'today' or 'timeline'
//   const { user, logout } = useAuth();

//   const fetchTodayMoodBoard = async () => {
//     try {
//       const response = await axios.get('http://localhost:5000/api/moodboards/today');
//       setTodayMoodBoard(response.data.data.moodBoard);
//     } catch (error) {
//       console.error('Error fetching today\'s moodboard:', error);
//     }
//   };

//   const fetchMoodBoards = async () => {
//     try {
//       const response = await axios.get('http://localhost:5000/api/moodboards/history');
//       setMoodBoards(response.data.data.moodBoards);
//     } catch (error) {
//       console.error('Error fetching moodboards:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTodayMoodBoard();
//     fetchMoodBoards();
//   }, []);

//   const handleMoodBoardCreated = () => {
//     setShowForm(false);
//     fetchTodayMoodBoard();
//     fetchMoodBoards();
//   };

//   if (loading) {
//     return (
//       <div className="loading-container">
//         <div className="spinner"></div>
//         <p>Loading your moodboards...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="dashboard">
//       <header className="dashboard-header">
//         <div>
//           <h1>Hello, {user?.username}! 👋</h1>
//           <p>How are you feeling today?</p>
//         </div>
//         <div className="header-actions">
//           <button onClick={logout} className="btn btn-outline">
//             Logout
//           </button>
//         </div>
//       </header>

//       {/* Navigation Tabs */}
//       <div className="view-tabs">
//         <button
//           className={`tab ${view === 'today' ? 'active' : ''}`}
//           onClick={() => setView('today')}
//         >
//           Today's Mood
//         </button>
//         <button
//           className={`tab ${view === 'timeline' ? 'active' : ''}`}
//           onClick={() => setView('timeline')}
//         >
//           History ({moodBoards.length})
//         </button>
//       </div>

//       {view === 'today' && (
//         <>
//           {!todayMoodBoard && !showForm && (
//             <div className="welcome-card">
//               <div className="welcome-content">
//                 <h2>Create Today's MoodBoard</h2>
//                 <p>Express your daily mood with emojis, GIFs, colors, and notes. You can create one per day!</p>
//                 <button 
//                   onClick={() => setShowForm(true)}
//                   className="btn btn-primary create-btn"
//                 >
//                   ✨ Create MoodBoard
//                 </button>
//               </div>
//             </div>
//           )}

//           {showForm && (
//             <EnhancedMoodBoardForm 
//               onCancel={() => setShowForm(false)}
//               onSuccess={handleMoodBoardCreated}
//             />
//           )}

//           {todayMoodBoard && (
//             <section className="today-section">
//               <h2>Today's MoodBoard</h2>
//               <MoodBoardCard moodboard={todayMoodBoard} isToday={true} />
//             </section>
//           )}
//         </>
//       )}

//       {view === 'timeline' && (
//         <section className="timeline-section">
//           <h2>Your MoodBoard Timeline</h2>
//           <MoodBoardTimeline moodboards={moodBoards} />
//         </section>
//       )}
//     </div>
//   );
// };

// export default Dashboard;






import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import EnhancedMoodBoardForm from '../components/EnhancedMoodBoardForm';
import MoodBoardTimeline from '../components/MoodBoardTimeline';
import MoodBoardCard from '../components/MoodBoardCard';
import axios from 'axios';

const Dashboard = () => {
  const [todayMoodBoard, setTodayMoodBoard] = useState(null);
  const [moodBoards, setMoodBoards] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('today'); // 'today' or 'timeline'
  const { user, logout } = useAuth();

  const fetchTodayMoodBoard = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/moodboards/today');
      setTodayMoodBoard(response.data.data.moodBoard);
    } catch (error) {
      console.error('Error fetching today\'s moodboard:', error);
    }
  };

  const fetchMoodBoards = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/moodboards/history');
      setMoodBoards(response.data.data.moodBoards);
    } catch (error) {
      console.error('Error fetching moodboards:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodayMoodBoard();
    fetchMoodBoards();
  }, []);

  const handleMoodBoardCreated = () => {
    setShowForm(false);
    fetchTodayMoodBoard();
    fetchMoodBoards();
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading your moodboards...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Hello, {user?.username}! 👋</h1>
          <p>How are you feeling today?</p>
        </div>
        <div className="header-actions">
          <button onClick={logout} className="btn btn-outline">
            🚪 Logout
          </button>
        </div>
      </header>

      {/* Enhanced Navigation Tabs */}
      <div className="view-tabs">
        <button
          className={`tab ${view === 'today' ? 'active' : ''}`}
          onClick={() => setView('today')}
        >
          📅 Today's Mood
          {todayMoodBoard && <span className="tab-badge">✓</span>}
        </button>
        <button
          className={`tab ${view === 'timeline' ? 'active' : ''}`}
          onClick={() => setView('timeline')}
        >
          📊 History 
          <span className="tab-badge">{moodBoards.length}</span>
        </button>
      </div>

      {view === 'today' && (
        <>
          {!todayMoodBoard && !showForm && (
            <div className="welcome-card">
              <div className="welcome-content">
                <h2>Create Today's MoodBoard</h2>
                <p>Express your daily mood with emojis, GIFs, colors, and notes. You can create one per day!</p>
                <button 
                  onClick={() => setShowForm(true)}
                  className="btn btn-primary create-btn"
                >
                  ✨ Create MoodBoard
                </button>
              </div>
            </div>
          )}

          {showForm && (
            <EnhancedMoodBoardForm 
              onCancel={() => setShowForm(false)}
              onSuccess={handleMoodBoardCreated}
            />
          )}

          {todayMoodBoard && (
            <section className="today-section">
              <h2>Today's MoodBoard</h2>
              <MoodBoardCard moodboard={todayMoodBoard} isToday={true} />
            </section>
          )}
        </>
      )}

      {view === 'timeline' && (
        <section className="timeline-section">
          <h2>Your MoodBoard Timeline</h2>
          <MoodBoardTimeline moodboards={moodBoards} />
        </section>
      )}
    </div>
  );
};

export default Dashboard;