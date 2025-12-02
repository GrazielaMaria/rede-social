import React from 'react';

const ListItem = ({ user }) => {
  return (
    <div className="user-card">
      {/* 1. Foto */}
      <img src={user.picture.large} alt={user.login.username} />
      
      <div className="user-info">
        {/* 2. Username */}
        <h3>@{user.login.username}</h3>
        
        <p>{user.name.first} {user.name.last}</p>
        
        {/* 3. Idade */}
        <p><strong>Idade:</strong> {user.dob.age} anos</p>
        
        {/* 4. Nacionalidade */}
        <p><strong>País:</strong> {user.nat}</p>
      </div>
    </div>
  );
};

export default ListItem;