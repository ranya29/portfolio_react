import React, { useState } from 'react'
import styles from '../styles/UseState.module.css'

export default function Exemple1() {
    const [weather, setWeather] =useState('soleil')

    const toggleWeather = () => {
        setWeather((prev) => (prev === '🌞soleil' ? '⛈️pluie' : '🌞soleil'))
    };
     return (
        <div>
            <h1>meteo actuelle : {weather}</h1>
            <button className={styles.btnStyle} onClick={toggleWeather}>changer meteo</button>
        </div>
     );
    }