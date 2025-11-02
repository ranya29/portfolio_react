import React from "react";
import "../style/Weather.css";
import WeatherCard from "../components/WeatherCard";
import SearchBar from "../components/SearchBar";

const weatherData = [
  { city: "Tunis", temperature: 23, icon: "/assets/some_sun.png" },
  { city: "Nabeul", temperature: 20, icon: "/assets/some_rain.png" },
  { city: "Bizerte", temperature: 22, icon: "/assets/some_sun.png" },
];

export default function Weather() {
  return (
    <div className="weather-page">
      <SearchBar />
      <div className="weather-container">
        {weatherData.map((item, index) => (
          <WeatherCard
            key={index}
            city={item.city}
            temperature={item.temperature}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  );
}
