import React from 'react';
import './Country.css'
const Country = ({country}) => {
    console.log(country.languages.languages)
    const handleVisited =() => {
        console.log('btn clicked')
    }
    return (
        <div className='country'>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name : {country.name.common}</h3>
            <h4>Official name : {country.name.official}</h4>
            <p>Population : {country.population.population}</p>
            <p>Regin : {country.region.region}</p>
            <p>Language:{country.languages.languages.eng}</p>
            <p>Containents : {country.continents.continents[0]}</p>
           <p>Area : {country.area.area} {country.area.area >300000 ? 'Big Country' : 'Small Country'}</p>
           <button onClick={handleVisited}> Not visited</button>
        </div>
    );
};

export default Country;