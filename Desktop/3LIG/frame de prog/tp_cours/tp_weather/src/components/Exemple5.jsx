import React, { useState } from "react";

export default function Exemple5() {
    const [countLikes, setCountLikes] = useState(0);

    const incrementLikes = () => {
        setCountLikes(prev => prev + 1);
    };

    return (
        <div>
            <h1>Compteur de likes</h1>
            <button onClick={incrementLikes}>{countLikes}</button>
        </div>
    );
}
