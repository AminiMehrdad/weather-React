import React, { useEffect, useState } from 'react';
import Header from './Header/header';
import Main from './Main/main';
import Weather from './Weather/weather';
import Map from './Map/map';

export default function CuntryApp() {

    const [country, setCountry] = useState({
        commanName: "Iran",
        officialName: "Islamic Republic of Iran",
        nativeName: "ایران",
        idd: "+98",
        capital: "Tehran",
        region: "Asia",
        languages: "Persian (Farsi)",
        population: "85961000",
        timeZone: "UTC+03:30",
        flag: "https://flagcdn.com/ir.svg",
        flag_alt:  "The flag of Iran is composed of three equal horizontal bands of green, white and red. A red emblem of Iran is centered in the white band and Arabic inscriptions in white span the bottom edge of the green band and the top edge of the red band."

    })
    const [contrys, setCountrys] = useState([])

    useEffect(() => {
        fetch("https://restcountries.com/v3.1/all?fields=name,capital,region,population,languages,timezones,idd,flags")
            .then((res => res.json()))
            .then((data) => {
                const countrysList = data.map((country) => {
                    return {
                        commanName: country.name.common,
                        officialName: country.name.official,
                        nativeName:Object.values(country.name.nativeName || {})[0]?.common
                        ? Object.values(country.name.nativeName)[0].common
                        : country.name.common,
                        idd: country.idd.root + country.idd.suffixes[0],
                        capital: country.capital[0],
                        region: country.region,
                        languages: Object.values(country.languages)[0],
                        population: country.population,
                        timeZone: country.timezones[0],
                        flag: country.flags.svg,
                        flag_alt: country.flags.alt
                    }
                })
                setCountrys(countrysList)
            })
    }, [])

    
    return (
        <>
            <Header countries={contrys} setCountry={setCountry}/>
            <main className="main-content container">
                <Main {...country}/>
                <Weather countryCaptal={country.capital}/>
                <Map countryName={country.commanName} />
            </main>
        </>
    );
}

