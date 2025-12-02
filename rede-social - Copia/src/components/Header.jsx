import React from 'react';

const Header = () => {
  return (
    <header>
      <h1>Rede Social</h1>
      {/* Exibe quem está logado estaticamente, conforme login padrão */}
      <span>Olá, Admin</span>
    </header>
  );
};

export default Header;