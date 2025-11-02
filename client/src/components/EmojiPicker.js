import React, { useState } from 'react';
import EmojiPicker from 'emoji-picker-react';

const CustomEmojiPicker = ({ onEmojiSelect, selectedEmojis }) => {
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

  return (
    <div className="emoji-picker-container">
      <label className="form-label">Emojis (1-5)</label>
      <div className="selected-emojis">
        {selectedEmojis.map((emoji, index) => (
          <span key={index} className="emoji-badge">
            {emoji}
            <button 
              type="button"
              onClick={() => removeEmoji(index)}
              className="remove-emoji"
            >
              ×
            </button>
          </span>
        ))}
      </div>
      
      {selectedEmojis.length < 5 && (
        <button
          type="button"
          onClick={() => setShowPicker(!showPicker)}
          className="btn btn-outline"
        >
          {showPicker ? 'Close Picker' : 'Add Emoji'}
        </button>
      )}
      
      {showPicker && (
        <div className="emoji-picker-wrapper">
          <EmojiPicker onEmojiClick={handleEmojiClick} />
        </div>
      )}
      
      {selectedEmojis.length === 0 && (
        <p className="error-text">Please select at least one emoji</p>
      )}
    </div>
  );
};

export default CustomEmojiPicker;