import React from 'react'

const Search = ({ searchTerm, setSearchTerm }) => {
    return (
        <div className="search-container">
            <i className="bi bi-search search-icon"></i>
            <input 
                type="text"
                className="search-input"
                placeholder="Search through thousands of movies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
    )
}

export default Search