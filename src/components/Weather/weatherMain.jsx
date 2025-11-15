import React from 'react';

const WeatherMain = ({wather, temp}) => {
    return (
        <div className="weather-main">
            <div className="weather-icon-wrapper">
                <img src="/cloudy-night-night-svgrepo-com.svg" alt="nght" width={"200"} height={"200"} />
                <p className="weather-description">{wather}</p>
            </div>
            <div className="temperature-display">
                <span className="temp-value">{temp}</span>
                <span className="temp-unit">°C</span>
            </div>
        </div>

    );
}

export default WeatherMain;
