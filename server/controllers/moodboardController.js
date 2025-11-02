const MoodBoard = require('../models/MoodBoard');

exports.createMoodBoard = async (req, res) => {
  try {
    const { emojis, imageUrl, colorTheme, note } = req.body;

    // Check if user already created a moodboard today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const existingMoodBoard = await MoodBoard.findOne({
      user: req.user._id,
      date: {
        $gte: today,
        $lt: tomorrow
      }
    });

    if (existingMoodBoard) {
      return res.status(400).json({
        message: 'You can only create one MoodBoard per day'
      });
    }

    const moodBoard = await MoodBoard.create({
      user: req.user._id,
      emojis,
      imageUrl,
      colorTheme,
      note,
      date: new Date()
    });

    res.status(201).json({
      status: 'success',
      data: {
        moodBoard
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'You can only create one MoodBoard per day'
      });
    }
    res.status(400).json({
      message: error.message
    });
  }
};

exports.getTodayMoodBoard = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const moodBoard = await MoodBoard.findOne({
      user: req.user._id,
      date: {
        $gte: today,
        $lt: tomorrow
      }
    });

    res.status(200).json({
      status: 'success',
      data: {
        moodBoard
      }
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

exports.getUserMoodBoards = async (req, res) => {
  try {
    const moodBoards = await MoodBoard.find({ user: req.user._id })
      .sort({ date: -1 })
      .select('-user');

    res.status(200).json({
      status: 'success',
      results: moodBoards.length,
      data: {
        moodBoards
      }
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

exports.getMoodBoardById = async (req, res) => {
  try {
    const moodBoard = await MoodBoard.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!moodBoard) {
      return res.status(404).json({
        message: 'No MoodBoard found with that ID'
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        moodBoard
      }
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};