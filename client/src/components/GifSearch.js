
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const GifSearch = ({ onGifSelect, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [gifs, setGifs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('trending');
  const [error, setError] = useState('');

  // Fallback GIF URLs for demo purposes
  const fallbackGifs = [
    'https://media.giphy.com/media/26uf759LlDftqZNVm/giphy.gif',
    'https://media.giphy.com/media/l0HlNQ03J5JxX6lva/giphy.gif',
    'https://media.giphy.com/media/3o7aTskHEUdgCQAXde/giphy.gif',
    'https://media.giphy.com/media/26AHPxxnSw1L9T1rW/giphy.gif',
    'https://media.giphy.com/media/l4HnKwiJJaJQB04Zq/giphy.gif',
    'https://media.giphy.com/media/3o72FfM5HJydzafgUE/giphy.gif',
    'https://media.giphy.com/media/l0HU7JI1m1eEwz7XW/giphy.gif',
    'https://media.giphy.com/media/26ufjJgV8Il0xfrzq/giphy.gif',
    'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif',
    'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif',
    'https://media.giphy.com/media/l0HlBO7eyRzq0YbYu/giphy.gif',
    'https://media.giphy.com/media/26AHCBE4n8REU3HkA/giphy.gif'
  ];

  const searchTerms = ['happy', 'excited', 'sad', 'angry', 'love', 'funny', 'cool', 'wow'];

  const fetchGifs = async (type = 'trending', query = '') => {
    setLoading(true);
    setError('');
    try {
      // Try Giphy API first
      const GIPHY_API_KEY = 'dc6zaTOxFJmzC'; // Public beta key (may not work)
      let url = '';
      
      if (type === 'trending') {
        url = `https://api.giphy.com/v1/gifs/trending?api_key=${GIPHY_API_KEY}&limit=20&rating=g`;
      } else if (type === 'search' && query.trim()) {
        url = `https://api.giphy.com/v1/gifs/search?api_key=${GIPHY_API_KEY}&q=${encodeURIComponent(query)}&limit=20&rating=g`;
      }

      console.log('Fetching from Giphy:', url);
      const response = await axios.get(url, { timeout: 5000 });
      
      if (response.data.data && response.data.data.length > 0) {
        const gifData = response.data.data.map(gif => ({
          id: gif.id,
          url: gif.images.original.url,
          title: gif.title,
          preview: gif.images.fixed_height.url
        }));
        setGifs(gifData);
        return;
      }
    } catch (error) {
      console.log('Giphy API failed, using fallback GIFs:', error.message);
    }

    // Fallback: Use demo GIFs
    try {
      if (type === 'trending') {
        // For trending, use our fallback GIFs
        const fallbackData = fallbackGifs.map((url, index) => ({
          id: `fallback-${index}`,
          url: url,
          title: `Demo GIF ${index + 1}`,
          preview: url
        }));
        setGifs(fallbackData);
      } else if (type === 'search' && query.trim()) {
        // For search, filter fallback GIFs or use placeholder
        const filteredGifs = fallbackGifs.filter((_, index) => 
          searchTerms.some(term => term.includes(query.toLowerCase()) || query.toLowerCase().includes(term))
        );
        
        const searchData = (filteredGifs.length > 0 ? filteredGifs : fallbackGifs).map((url, index) => ({
          id: `search-${index}`,
          url: url,
          title: `Search Result ${index + 1}`,
          preview: url
        }));
        setGifs(searchData);
        
        if (filteredGifs.length === 0) {
          setError(`No exact matches for "${query}". Showing trending GIFs instead.`);
        }
      }
    } catch (fallbackError) {
      console.error('Fallback also failed:', fallbackError);
      setError('Failed to load GIFs. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  // Load trending GIFs when component mounts
  useEffect(() => {
    fetchGifs('trending');
  }, []);

  // Load GIFs when tab changes
  useEffect(() => {
    if (activeTab === 'trending') {
      fetchGifs('trending');
    } else if (activeTab === 'search' && searchTerm.trim()) {
      fetchGifs('search', searchTerm);
    } else if (activeTab === 'search') {
      setGifs([]);
    }
  }, [activeTab]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setActiveTab('search');
      fetchGifs('search', searchTerm);
    } else {
      setError('Please enter a search term');
    }
  };

  const handleTrendingClick = () => {
    setActiveTab('trending');
    setSearchTerm('');
    setError('');
    fetchGifs('trending');
  };

  const handleSearchTabClick = () => {
    setActiveTab('search');
    setError('');
    if (searchTerm.trim()) {
      fetchGifs('search', searchTerm);
    } else {
      setGifs([]);
    }
  };

  const handleQuickSearch = (term) => {
    setSearchTerm(term);
    setActiveTab('search');
    fetchGifs('search', term);
  };

  return (
    <div className="gif-search-modal">
      <div className="gif-search-content">
        <div className="gif-search-header">
          <h3>🎬 Choose a GIF</h3>
          <button onClick={onClose} className="close-btn" title="Close">
            ×
          </button>
        </div>

        <div className="gif-search-tabs">
          <button
            className={`tab-btn ${activeTab === 'trending' ? 'active' : ''}`}
            onClick={handleTrendingClick}
          >
            🔥 Trending
          </button>
          <button
            className={`tab-btn ${activeTab === 'search' ? 'active' : ''}`}
            onClick={handleSearchTabClick}
          >
            🔍 Search
          </button>
        </div>

        {activeTab === 'search' && (
          <>
            <form onSubmit={handleSearch} className="gif-search-form">
              <input
                type="text"
                placeholder="Search for GIFs (e.g., happy, excited, sad)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="gif-search-input"
              />
              <button type="submit" className="btn btn-primary">
                Search
              </button>
            </form>

            {/* Quick Search Suggestions */}
            <div className="quick-search">
              <p>Quick search:</p>
              <div className="quick-search-tags">
                {searchTerms.map(term => (
                  <button
                    key={term}
                    className="quick-search-tag"
                    onClick={() => handleQuickSearch(term)}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {error && (
          <div className="error-message" style={{ 
            marginBottom: '1rem', 
            textAlign: 'center',
            background: 'var(--bg-primary)',
            padding: '0.75rem',
            borderRadius: '8px',
            border: '1px solid var(--border-color)'
          }}>
            {error}
          </div>
        )}

        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading GIFs...</p>
          </div>
        ) : (
          <>
            {gifs.length > 0 ? (
              <div className="gif-grid">
                {gifs.map((gif) => (
                  <div
                    key={gif.id}
                    className="gif-item"
                    onClick={() => onGifSelect(gif.url)}
                    title="Click to select this GIF"
                  >
                    <img
                      src={gif.preview}
                      alt={gif.title}
                      loading="lazy"
                      onError={(e) => {
                        // If GIF fails to load, show a placeholder
                        e.target.src = `https://via.placeholder.com/150x150/6366f1/ffffff?text=GIF`;
                      }}
                    />
                  </div>
                ))}
              </div>
            ) : (
              !loading && activeTab === 'search' && (
                <div className="empty-timeline">
                  <p>Enter a search term above to find GIFs</p>
                  <p className="small-text">Try: happy, excited, sad, angry, love, funny</p>
                </div>
              )
            )}
          </>
        )}

        {!loading && gifs.length > 0 && (
          <div style={{ 
            textAlign: 'center', 
            marginTop: '1rem', 
            color: 'var(--text-secondary)',
            fontSize: '0.875rem'
          }}>
            <p>Click on any GIF to select it</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GifSearch;