import React, { useState, useEffect } from 'react';
import './App.css';

import Login from './components/Login.jsx';
import Header from './components/Header.jsx';
import Section from './components/Section.jsx';
import List from './components/list.jsx';
import Footer from './components/footer.jsx';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [allUsers, setAllUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('https://randomuser.me/api/?results=20');
        const data = await res.json();

        setAllUsers(data.results);
        setFilteredUsers(data.results);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleSearch = (e) => {
    const text = e.target.value.toLowerCase();
    setSearchTerm(text);

    const result = allUsers.filter((user) => {
      const name = `${user.name.first} ${user.name.last}`.toLowerCase();
      const username = user.login.username.toLowerCase();
      return name.includes(text) || username.includes(text);
    });

    setFilteredUsers(result);
  };

  const usersToDisplay = filteredUsers.slice(0, 20);

  // 🔥 AQUI ENTRA O LOGIN ANTES DE TUDO
  if (!isLoggedIn) {
    return <Login onLogin={setIsLoggedIn} />;
  }

  // Carregando
  if (isLoading) {
    return (
      <div className="login-container">
        <h2>Carregando amigos...</h2>
      </div>
    );
  }

  // 🔥 AQUI ENTRA SUA TELA PRINCIPAL (AMIGOS LADO A LADO)
  return (
    <div className="app-main">
      <Header />

      <Section>
        <input 
          type="text"
          className="search-input"
          placeholder="Pesquisar amigos..."
          value={searchTerm}
          onChange={handleSearch}
        />

        {/* Fotos lado a lado */}
        <List users={usersToDisplay} />
      </Section>

      <Footer />
    </div>
  );
}

export default App;
