import React, { useState } from 'react';
import axios from 'axios';
import EnhancedEmojiPicker from './EnhancedEmojiPicker';
import GifSearch from './GifSearch';

const EnhancedMoodBoardForm = ({ onCancel, onSuccess }) => {
  const [formData, setFormData] = useState({
    emojis: [],
    imageUrl: '',
    colorTheme: '#6366f1',
    note: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showGifSearch, setShowGifSearch] = useState(false);

  const handleEmojiSelect = (emojis) => {
    setFormData({ ...formData, emojis });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleGifSelect = (gifUrl) => {
    setFormData({ ...formData, imageUrl: gifUrl });
    setShowGifSearch(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.emojis.length === 0) {
      setError('Please select at least one emoji');
      return;
    }

    if (!formData.imageUrl) {
      setError('Please provide an image URL or select a GIF');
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
    <div className="enhanced-moodboard-form">
      <h2>Create Your MoodBoard</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} className="moodboard-form">
        <EnhancedEmojiPicker
          onEmojiSelect={handleEmojiSelect}
          selectedEmojis={formData.emojis}
        />

        <div className="form-group">
          <label htmlFor="imageUrl">Image/GIF URL</label>
          <div className="image-url-container">
            <input
              type="url"
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="Paste image URL or click to search GIFs"
              required
            />
            <button
              type="button"
              onClick={() => setShowGifSearch(true)}
              className="btn btn-outline gif-search-btn"
            >
              Search GIFs
            </button>
          </div>
          <small>Paste a link or search for GIFs using Giphy</small>
          
          {formData.imageUrl && (
            <div className="image-preview">
              <img 
                src={formData.imageUrl} 
                alt="Preview" 
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          )}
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
                title={color}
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
            placeholder="How are you feeling today? Share your thoughts..."
            required
          />
          <div className="character-count">
            {formData.note.length}/200 characters
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-outline"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || formData.emojis.length === 0}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Creating...
              </>
            ) : (
              'Create MoodBoard'
            )}
          </button>
        </div>
      </form>

      {showGifSearch && (
        <GifSearch
          onGifSelect={handleGifSelect}
          onClose={() => setShowGifSearch(false)}
        />
      )}
    </div>
  );
};

export default EnhancedMoodBoardForm;