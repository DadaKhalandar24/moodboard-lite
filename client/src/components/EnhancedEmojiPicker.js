import React, { useState } from 'react';
import EmojiPicker from 'emoji-picker-react';

const EnhancedEmojiPicker = ({ onEmojiSelect, selectedEmojis }) => {
  const [showPicker, setShowPicker] = useState(false);

  const handleEmojiClick = (emojiObject) => {
    if (selectedEmojis.length < 5) {
      onEmojiSelect([...selectedEmojis, emojiObject.emoji]);
    }
  };

  const removeEmoji = (index) => {
    const newEmojis = selectedEmojis.filter((_, i) => i !== index);
    onEmojiSelect(newEmojis);
  };

  const clearAllEmojis = () => {
    onEmojiSelect([]);
  };

  return (
    <div className="enhanced-emoji-picker">
      <label className="form-label">Emojis ({selectedEmojis.length}/5)</label>
      
      <div className="selected-emojis-container">
        <div className="selected-emojis">
          {selectedEmojis.map((emoji, index) => (
            <span key={index} className="emoji-badge">
              <span className="emoji">{emoji}</span>
              <button 
                type="button"
                onClick={() => removeEmoji(index)}
                className="remove-emoji"
                title="Remove emoji"
              >
                ×
              </button>
            </span>
          ))}
          {selectedEmojis.length === 0 && (
            <span className="placeholder">No emojis selected</span>
          )}
        </div>
        
        {selectedEmojis.length > 0 && (
          <button
            type="button"
            onClick={clearAllEmojis}
            className="clear-all-btn"
          >
            Clear All
          </button>
        )}
      </div>
      
      <div className="emoji-picker-controls">
        {selectedEmojis.length < 5 && (
          <button
            type="button"
            onClick={() => setShowPicker(!showPicker)}
            className="btn btn-outline"
          >
            {showPicker ? 'Close Picker' : 'Add Emoji'}
          </button>
        )}
        
        <div className="emoji-count">
          {selectedEmojis.length}/5 emojis
        </div>
      </div>
      
      {showPicker && (
        <div className="emoji-picker-wrapper">
          <EmojiPicker 
            onEmojiClick={handleEmojiClick}
            searchDisabled={false}
            skinTonesDisabled
            height={400}
            width="100%"
          />
        </div>
      )}
    </div>
  );
};

export default EnhancedEmojiPicker;