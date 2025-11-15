import React from 'react';

const InfoItem = ({icon, label, value}) => {
    return (
        <div className="info-item">
            <div className="info-icon">{icon}</div>
            <div className="info-content">
                <span className="info-label">{label}</span>
                <span className="info-value">{value}</span>
            </div>
        </div>
    );
}

export default InfoItem;
