import React, { useState } from 'react';
import axios from 'axios';
import CustomEmojiPicker from './EmojiPicker';

const MoodBoardForm = ({ onCancel, onSuccess }) => {
  const [formData, setFormData] = useState({
    emojis: [],
    imageUrl: '',
    colorTheme: '#6366f1',
    note: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmojiSelect = (emojis) => {
    setFormData({ ...formData, emojis });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.emojis.length === 0) {
      setError('Please select at least one emoji');
      return;
    }

    if (!formData.imageUrl) {
      setError('Please provide an image URL');
      return;
    }

    if (!formData.note.trim()) {
      setError('Please write a note');
      return;
    }

    setLoading(true);

    try {
      await axios.post('http://localhost:5000/api/moodboards', formData);
      onSuccess();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create moodboard');
    } finally {
      setLoading(false);
    }
  };

  const presetColors = [
    '#6366f1', '#ec4899', '#f59e0b', '#10b981', '#ef4444',
    '#8b5cf6', '#06b6d4', '#84cc16', '#f97316', '#64748b'
  ];

  return (
    <div className="moodboard-form-container">
      <h2>Create Your MoodBoard</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} className="moodboard-form">
        <CustomEmojiPicker
          onEmojiSelect={handleEmojiSelect}
          selectedEmojis={formData.emojis}
        />

        <div className="form-group">
          <label htmlFor="imageUrl">Image/GIF URL</label>
          <input
            type="url"
            id="imageUrl"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="https://example.com/image.gif"
            required
          />
          <small>Paste a link to your favorite image or GIF</small>
        </div>

        <div className="form-group">
          <label>Color Theme</label>
          <div className="color-picker">
            {presetColors.map((color) => (
              <button
                key={color}
                type="button"
                className={`color-option ${formData.colorTheme === color ? 'selected' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setFormData({ ...formData, colorTheme: color })}
              />
            ))}
          </div>
          <input
            type="text"
            name="colorTheme"
            value={formData.colorTheme}
            onChange={handleChange}
            placeholder="#6366f1"
            pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
          />
        </div>

        <div className="form-group">
          <label htmlFor="note">Note (max 200 characters)</label>
          <textarea
            id="note"
            name="note"
            value={formData.note}
            onChange={handleChange}
            maxLength={200}
            rows={3}
            placeholder="How are you feeling today?"
            required
          />
          <small>{formData.note.length}/200 characters</small>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-outline"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create MoodBoard'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MoodBoardForm;