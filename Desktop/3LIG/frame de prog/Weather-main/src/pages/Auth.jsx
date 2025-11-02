import React from "react";

export default function Auth() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Interface d’authentification</h2>
      <form>
        <input type="text" placeholder="Nom d’utilisateur" /> <br /><br />
        <input type="password" placeholder="Mot de passe" /> <br /><br />
        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}
