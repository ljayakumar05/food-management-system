
import React from 'react';
import './StatsCard.css';

function StatsCard({ title, value, icon: Icon, variant }) {
    return (
        <div className={`stats-card ${variant}`}>

            {/* Card Icon */}
            <div className="stats-icon">
                <Icon size={28} />
            </div>

            {/* Card Information */}
            <div className="stats-info">
                <h3>{title}</h3>
                <p>{value}</p>
            </div>

        </div>
    );
}

export default StatsCard;
