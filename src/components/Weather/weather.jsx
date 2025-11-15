import React, { useEffect, useState } from 'react';
import CardHeader from '../tools/cardHeader';
import WeatherMain from './weatherMain';
import Items from './items';

const Weather = ({countryCaptal}) => {

    const [wether, setWether] = useState({})

    useEffect(() => {
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${countryCaptal}&appid=790f71cf8b5e2ba1b2a4c85f35c0edaa&units=metric`)
        .then(res => res.json())
        .then((data) => {
            setWether({
                weather: data.weather[0].description,
                temp: `${data.main.temp}`,
                wind: `${data.wind.speed} km/h`,
                humidity: `${data.main.humidity}%`,
                visibility: `${data.visibility} km`
            })
        })

    }, [countryCaptal])

    const items = [
        {icon:"💨", label:"Wind Speed", value:wether.wind},
        {icon:"💧", label:"Humidity", value:wether.humidity},
        {icon:"👁️", label:"Visibility", value:wether.visibility}
    ]
    return (
        <section className="card weather-card">
            <CardHeader headerName={"Tehran Weather"} kindData={"Updated"} />
            <div className="card-body">
                <WeatherMain wather={wether.weather}  temp={wether.temp}/>
                <div className="weather-details">
                    {
                        items.map((item, index) => (
                            <Items
                                key={index}
                                icon={item.icon}
                                label={item.label}
                                value={item.value}
                             />
                        ))
                    }
                </div>
            </div>
        </section>
    );
}

export default Weather;
