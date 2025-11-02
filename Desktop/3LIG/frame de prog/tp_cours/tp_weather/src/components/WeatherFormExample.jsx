import { useState } from "react";
import styles from "../styles/WeatherFormExample.module.css";

export default function WeatherFormExample() {
  const [weather, setWeather] = useState({
    city: "Tunis",
    temperature: 25,
    condition: "☀️ Ensoleillé",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setWeather((prev)=> ({...prev,[name]:value,
    }));
  };

  const resetWeather = () => {
    setWeather({
      city: " ",
      temperature: " ",
      condition: " ",
    });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Modifier la météo</h2>

      <form className={styles.form}>
        <input
          type="text"
          name="city"
          value={weather.city}
          onChange={handleChange}
          placeholder="Nom de la ville"
          className={styles.input}
        />

        <input
          type="number"
          name="temperature"
          value={weather.temperature}
          onChange={handleChange}
          placeholder="Température (°C)"
          className={styles.input}
        />

        <select
          name="condition"
          value={weather.condition}
          onChange={handleChange}
          className={styles.select}
        >
          <option value="☀️ Ensoleillé">☀️ Ensoleillé</option>
          <option value="🌧️ Pluvieux">🌧️ Pluvieux</option>
          <option value="⛅ Nuageux">⛅ Nuageux</option>
          <option value="❄️ Neigeux">❄️ Neigeux</option>
        </select>

        <button
          type="button"
          onClick={resetWeather}
          className={styles.resetBtn}
        >
          Réinitialiser
        </button>
      </form>
      <h3> ville: {weather.city || "-"}</h3>
      <p>temperature : {weather.temperature || "-"}</p>
      <p> condition : {weather.condition || "-"}</p>
    </div>
  );
}
