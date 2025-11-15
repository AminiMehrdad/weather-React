import React, { useState, useEffect } from 'react';
import CardHeader from '../tools/cardHeader';

const Map = ({ countryName }) => {
    const [mapData, setMapData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!countryName) {
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);

        fetch(`https://restcountries.com/v3.1/name/${countryName}`)
            .then(res => {
                if (!res.ok) throw new Error('Country not found');
                return res.json();
            })
            .then(data => {
                const country = data[0];
                setMapData({
                    name: country.name.common,
                    lat: country.latlng[0],
                    lng: country.latlng[1],
                    googleMapsUrl: country.maps.googleMaps
                });
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [countryName]);

    // ساخت URL برای Google Maps Embed
    const getEmbedUrl = () => {
        if (!mapData) return '';
        
        const { lat, lng, name } = mapData;
        return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6632496!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2s${encodeURIComponent(name)}!5e0!3m2!1sen!2s`;
    };

    return (
        <section className="card map-card">
            <CardHeader headerName={"Location"} />
            
            <div className="card-body map-body">
                {loading && (
                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        alignItems: 'center', 
                        height: '100%',
                        color: '#666'
                    }}>
                        Loading map...
                    </div>
                )}

                {error && (
                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        alignItems: 'center', 
                        height: '100%',
                        color: '#d32f2f'
                    }}>
                        Error: {error}
                    </div>
                )}

                {!loading && !error && mapData && (
                    <iframe
                        src={getEmbedUrl()}
                        width="100%"
                        height="100%"
                        style={{
                            border: '0',
                            borderRadius: "12px"
                        }}
                        allowFullScreen
                        loading="lazy"
                        title={`Map showing location of ${mapData.name}`}
                    />
                )}

                {!loading && !error && !mapData && !countryName && (
                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        alignItems: 'center', 
                        height: '100%',
                        color: '#999'
                    }}>
                        Please select a country
                    </div>
                )}
            </div>
        </section>
    );
}

export default Map;
