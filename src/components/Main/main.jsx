import React from 'react';
import FlagAndTitle from './flagAndTitle';
import InfoItem from './infoItem';
import CardHeader from '../tools/cardHeader';

const Main = ({
    commanName, officialName, nativeName,
    idd, capital, region,
    languages, population , timeZone
    ,flag, flag_alt
    }) => {
    const infoData = [
        {icon:"🏛️", label:"Capital", value:capital},
        {icon:"🌏", label:"Region", value:region},
        {icon:"👥", label:"Population", value:population},
        {icon:"💬", label:"Languages", value:languages},
        {icon:"⏰", label:"Timezone", value: timeZone},
        {icon:"📞", label:"Calling Code", value:idd}
    ]

    return (
         <section className="card country-overview">
            <CardHeader headerName={"Country Overview"} kindData={"Live Data"}/>
                
                <div className="card-body">
                    <FlagAndTitle 
                    commanName={commanName}
                    officialName={officialName}
                    nativeName={nativeName}
                    flag={flag}
                    flag_alt={flag_alt}
                    />
                    <div className='info-grid'>
                    {infoData.map((item, index) => (
                        <InfoItem 
                            key={index}
                            icon={item.icon}
                            label={item.label}
                            value={item.value}
                        />
                    ))}

                    </div>
                </div>
            </section>
    );
}

export default Main;
