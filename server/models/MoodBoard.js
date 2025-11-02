
const mongoose = require('mongoose');
const validator = require('validator'); // Add this import

const moodBoardSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'MoodBoard must belong to a user']
  },
  emojis: {
    type: [String],
    required: [true, 'At least one emoji is required'],
    validate: {
      validator: function(emojis) {
        return emojis.length > 0 && emojis.length <= 5;
      },
      message: 'You can add 1 to 5 emojis'
    }
  },
  imageUrl: {
    type: String,
    required: [true, 'Image URL is required'],
    validate: {
      validator: function(url) {
        return validator.isURL(url); // Now validator is defined
      },
      message: 'Please provide a valid image URL'
    }
  },
  colorTheme: {
    type: String,
    required: [true, 'Color theme is required'],
    match: [/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Please provide a valid hex color']
  },
  note: {
    type: String,
    required: [true, 'Note is required'],
    maxlength: [200, 'Note cannot exceed 200 characters'],
    trim: true
  },
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Compound index to ensure one moodboard per user per day
moodBoardSchema.index({ user: 1, date: 1 }, { unique: true });

// Virtual for formatted date
moodBoardSchema.virtual('formattedDate').get(function() {
  return this.date.toISOString().split('T')[0];
});

module.exports = mongoose.model('MoodBoard', moodBoardSchema);