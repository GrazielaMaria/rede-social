import React from 'react';
import ListItem from './ListItem';

const List = ({ users }) => {
  return (
    <div className="user-list">
      {users.map((user, index) => (
        // Usamos index aqui apenas por simplicidade, ideal seria user.login.uuid
        <ListItem key={index} user={user} />
      ))}
    </div>
  );
};

export default List;