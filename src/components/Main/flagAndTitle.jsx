import React from 'react';

const FlagAndTitle = ({commanName, officialName, nativeName,flag, flag_alt}) => {
    return (
        <div className="country-hero">
            <div className="flag-container">
                <div className="flag">
                    <img src={flag} alt={flag_alt} width={"100%"} height={"100%"} />
                </div>
            </div>
            <div className="country-title">
                <h3>{`${commanName} (${officialName})`}</h3>
                <p className="native-name">{nativeName}</p>
            </div>
        </div>
    );
}

export default FlagAndTitle;
