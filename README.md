# MoodBoard Lite 🎨

A beautiful full-stack MERN application for tracking daily moods through emojis, GIFs, colors, and notes. Express yourself creatively every day!

![MoodBoard Lite](https://via.placeholder.com/1200x600/6366f1/ffffff?text=MoodBoard+Lite+-+Express+Your+Daily+Mood)

## ✨ Features

### 🎯 Core Features
- **Daily Mood Tracking** - Create one moodboard per day
- **Emoji Expressions** - Select 1-5 emojis to represent your mood
- **GIF Integration** - Add images/GIFs via URL or built-in search
- **Color Themes** - Choose colors that match your mood
- **Personal Notes** - Write short notes (up to 200 characters)
- **Secure Authentication** - JWT-based signup/login system

### 🚀 Bonus Features
- **Giphy API Integration** - Search and select GIFs directly in-app
- **Enhanced Emoji Picker** - Easy emoji selection with categories
- **Light/Dark Mode** - Toggle between themes with persistence
- **Timeline View** - Browse mood history grouped by month
- **Mobile Responsive** - Optimized for all device sizes
- **Smooth Animations** - Beautiful transitions and micro-interactions

## 🛠️ Tech Stack

### Frontend
- **React** (v18) - Modern functional components with hooks
- **React Router** - Client-side routing
- **Context API** - State management for auth and theme
- **Axios** - HTTP client for API calls
- **CSS3** - Custom styling with CSS variables
- **emoji-picker-react** - Enhanced emoji selection

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Token authentication
- **bcryptjs** - Password hashing
- **Validator** - Input validation

⭐ Bonus Features Implemented

✅ Core Requirements (All Implemented)
JWT Authentication - Secure login/signup with token-based auth

MoodBoard Creation - Daily mood entries with emojis, images, colors, notes

One Per Day Limit - Prevents multiple entries per user per day

MoodBoard Viewing - Today's view and history timeline

Protected Routes - Secure access to authenticated pages

🎁 Enhanced Bonus Features
1. Giphy API Integration ⭐
Built-in GIF search functionality

Trending GIFs display

Search by mood keywords

Fallback system for offline demo

2. Enhanced Emoji Picker ⭐
emoji-picker-react integration

Multiple emoji selection (1-5 emojis)

Visual emoji management

Category-based emoji browsing

3. Light/Dark Mode Toggle ⭐
System-level theme switching

Persistent theme preference

Smooth transitions

Accessible theme toggle

4. Timeline/Calendar View ⭐
Monthly grouped mood history

Sort by newest/oldest

Visual timeline layout

Responsive grid design

5. Advanced State Management ⭐
React Context for auth and theme

Efficient state updates

Persistent login state

Optimized re-renders

6. Smooth Animations & Transitions ⭐
CSS animations for interactions

Loading spinners and states

Hover effects and micro-interactions

Page transition animations

7. Mobile Responsiveness ⭐
Mobile-first design approach

Responsive grid layouts

Touch-friendly interfaces

Optimized mobile navigation

8. Enhanced UI/UX ⭐
Modern glass-morphism design

Consistent color schemes

Intuitive navigation

Accessibility considerations

9. Error Handling & Validation ⭐
Form validation with user feedback

API error handling

Network error recovery

Graceful fallback states

10. Performance Optimizations ⭐
Lazy loading for images

Efficient API calls

Optimized bundle size

Fast initial load



## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Git

### 1. Clone Repository
```bash
git clone https://github.com/DadaKhalandar24/moodboard-lite
cd moodboard-lite




1. Clone and Setup Backend
bash
# Clone the repository
git clone <https://github.com/DadaKhalandar24/moodboard-lite>
cd moodboard-lite

# Setup backend
cd server
npm install

# Create environment file
echo "PORT=5000
MONGODB_URI=mongodb://localhost:27017/moodboard-lite
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development" > .env

# Start backend server
npm run dev


2. Setup Frontend (in new terminal)
bash
# Navigate to client directory
cd ../client

# Install dependencies
npm install

# Start React app
npm start


DataBase : mongoDB Compass

