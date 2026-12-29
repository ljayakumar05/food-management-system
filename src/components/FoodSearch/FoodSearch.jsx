 
import React from 'react';
import { Search, X } from 'lucide-react';

import './FoodSearch.css';

function FoodSearch({ searchTerm, setSearchTerm }) {

    return (
        <div className="food-search">

            <Search className="search-icon" />

            <input
                type="text"
                placeholder="Search food items..."
                aria-label="Search food items"
                value={searchTerm}
                onChange={(e) =>
                    setSearchTerm(e.target.value)
                }
            />

            {searchTerm && (
                <button
                    type="button"
                    className="clear-search"
                    aria-label="Clear search"
                    onClick={() => setSearchTerm('')}
                >
                    <X />
                </button>
            )}

        </div>
    );
}

export default FoodSearch;
