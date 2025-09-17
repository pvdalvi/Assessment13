import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteUser } from '../store/UserSlicer';
import EditUser from './EditUser';

function ViewUsers() {
  const users = useSelector((state) => state.users);
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleEdit = (user) => {
    setCurrentUser(user);
    setEditing(true);
  };

  return (
    <div>
      {editing ? (
        <EditUser currentUser={currentUser} setEditing={setEditing} />
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.name} ({user.email})
              <button onClick={() => handleEdit(user)}>Edit</button>
              <button onClick={() => dispatch(deleteUser(user.id))}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ViewUsers;
