const express = require('express');
const { protect } = require('../controllers/authController');
const {
  createMoodBoard,
  getTodayMoodBoard,
  getUserMoodBoards,
  getMoodBoardById
} = require('../controllers/moodboardController');

const router = express.Router();

router.use(protect); // All routes below are protected

router.post('/', createMoodBoard);
router.get('/today', getTodayMoodBoard);
router.get('/history', getUserMoodBoards);
router.get('/:id', getMoodBoardById);

module.exports = router;