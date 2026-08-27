import React from 'react'
import './Card.css'

const Card = ({country}) => {
  return (
            <div className="country-card" >
              <div className="flag-wrapper">
                <img 
                  src={country.flags?.svg || country.flags?.png || country.flag} 
                  alt={country.name?.common || country.name} 
                />
              </div>
              <div className="country-info">
                <h3>{country.name?.common || country.name}</h3>
                <p>{Array.isArray(country.capital) ? country.capital[0] : country.capital}</p>
              </div>
            </div>
  )
}

export default Card          