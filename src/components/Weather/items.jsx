import React from 'react';

const Items = ({ icon, label, value }) => {
    return (
        <div className="weather-detail-item">
            <span className="detail-icon">{icon}</span>
            <div>
                <p className="detail-label">{label}</p>
                <p className="detail-value">{value}</p>
            </div>
        </div>
    );
}

export default Items;
