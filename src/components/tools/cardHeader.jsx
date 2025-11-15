import React from 'react';

const CardHeader = ({headerName, kindData}) => {
    return (
        <div className="card-header">
            <h2>{headerName}</h2>
            <span className="badge">{kindData}</span>
        </div>
    );
}

export default CardHeader;
