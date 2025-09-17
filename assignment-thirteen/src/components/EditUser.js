import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { updateUser } from '../store/UserSlicer';

function EditUser({ currentUser, setEditing }) {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const dispatch = useDispatch();

  useEffect(() => {
    setName(currentUser.name);
    setEmail(currentUser.email);
  }, [currentUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateUser({ id: currentUser.id, name, email }));
    setEditing(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input 
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit">Update</button>
      <button type="button" onClick={() => setEditing(false)}>Cancel</button>
    </form>
  );
}

export default EditUser;
