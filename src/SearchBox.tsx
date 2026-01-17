import React, { useState, useCallback, KeyboardEvent, useRef } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import './SearchBox.css'; // Import the CSS file for styling

interface SearchBoxProps {
  onSearch: (searchTerm: string) => void;
  onNext: () => void;
}

const SearchBox: React.FC<SearchBoxProps> = ({ onSearch, onNext }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const lastSearchTermRef = useRef('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleSearch = useCallback(() => {
    if (!searchTerm.trim()) {
      return;
    }

    onSearch(searchTerm);
    lastSearchTermRef.current = searchTerm;
  }, [searchTerm, onSearch]);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      if (!searchTerm.trim()) {
        return;
      }
      
      // If this is a new search term or first search, perform initial search
      if (lastSearchTermRef.current !== searchTerm) {
        handleSearch();
      } else {
        // If same search term, go to next result
        onNext();
      }
    }
  };

  return (
    <div className="floating-search-container">
      <div className="search-input-group">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          value={searchTerm}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Search nodes..."
          className="floating-search-input"
          autoFocus
        />
      </div>
      {searchTerm && (
        <button 
          onClick={onNext} 
          className="next-button"
          title="Next"
        >
          <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchBox;
