import React from "react";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
export default function Header() {
    const { user, login, logout } = useContext(AuthContext);
    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const handleLogin = async (e) => {
    e.preventDefault();

    const ok = await login(username, password);

    if (!ok) {
        alert("Credenciales incorrectas. Por favor, intenta nuevamente.");
    }
};
  return (
    <div>
      <header>
        <div className="title">
          <h1 className="red-text logo-title">TRAILERFLIX</h1>
        </div>
        <div className="login-container">
          {!user ? (
          <form id="loginForm" className="login-form-visible" onSubmit={handleLogin}>
            <input type="text" id="username" placeholder="Usuario" value={username} onChange={(e) => setUserName(e.target.value)} required />
            <input
              type="password"
              id="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <p id="loginError" className="login-error" aria-live="polite"></p>
            <button type="submit" id="loginSubmitBtn">
              Ingresar
            </button>
          </form>
            ) : (
          <div id="userInfo">
            <span id="userNameDisplay"> {`Bienvenido, ${user.fullName}`}</span>
            <button id="logoutBtn" onClick={logout}>
              Cerrar sesión
            </button>
          </div>
            )}
        </div>
      </header>
    </div>
  );
}
