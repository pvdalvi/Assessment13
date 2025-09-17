import React from 'react';
import AddUser from './components/AddUser';
import ViewUsers from './components/ViewUsers';

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Redux CRUD (Frontend State)</h1>
      <AddUser />
      <ViewUsers />
    </div>
  );
}

export default App;