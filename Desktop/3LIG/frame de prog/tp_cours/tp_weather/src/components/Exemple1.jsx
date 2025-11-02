import React, { useState } from "react";

export default function Exemple1() {
const [city, setCity] = useState("Tunis");const handleChange = () => {
    setCity("Bizerte");
};

return (
    <div>
        <h1>Bonjour {city}</h1>
        <button onClick={handleChange}>Changer la ville</button>
    </div>
);
}