import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false); // <-- ADICIONADO
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === 'admin' && password === 'star') {
      onLogin(true);
    } else {
      setError('Usuário ou senha são inválidos');
    }
  };

  return (
    <form className="login-box" onSubmit={handleLogin}>
      
      <h2>Rede Social</h2>

      <input 
        type="text"
        placeholder="Usuário"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      {/* CAMPO DE SENHA COM ÍCONE */}
      <div className="password-wrapper">
        <input
          type={showPass ? "text" : "password"}
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <span 
          className="eye-icon"
          onClick={() => setShowPass(!showPass)}
        >
          {showPass ? "👁️" : "👁️‍🗨️"}
        </span>
      </div>

      {/* ERRO */}
      {error && <p className="error">{error}</p>}

      <button type="submit">Entrar</button>
    </form>
  );
}
