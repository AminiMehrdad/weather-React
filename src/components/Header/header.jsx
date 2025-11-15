import React, { useState, useMemo } from 'react';

function Header({ countries, setCountry }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);

    // فیلتر کردن کشورها
    const suggestions = useMemo(() => {
        if (!searchTerm) return [];

        return countries
            .filter(country =>
                country.commanName.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .slice(0, 5);
    }, [searchTerm, countries]);

    function findCountry(countryName) {
        const country = countries.filter(item =>
            item.commanName.toLowerCase() === countryName.toLowerCase()
        );

        console.log(country);

    
        if (country.length > 0) {
            setCountry(country[0]); 
        } else {
            setCountry(null);
        }
    }

    const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
        findCountry(e.target.value);
    } 
    
};

    return (
        <header className="header">
            <div className="container">
                <h1 className="logo">🌍 Country Explorer</h1>
                <div className="search-wrapper">
                    <input
                        type="text"
                        onKeyDown={handleKeyDown}
                        className="search-input"
                        placeholder="Search for a country..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onFocus={() => setShowSuggestions(true)}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    />
                    <button className="search-btn" onClick={() => findCountry(searchTerm)}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.35-4.35"></path>
                        </svg>
                    </button>

                    {showSuggestions && suggestions.length > 0 && (
                        <ul className="suggestions">
                            {suggestions.map(country => (
                                <li
                                    key={country.commanName}
                                    onClick={() => {
                                        setSearchTerm(country.commanName);
                                        setShowSuggestions(false);
                                        findCountry(country.commanName)
                                    }}
                                >
                                    {country.commanName}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Header;
