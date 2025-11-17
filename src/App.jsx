import React from 'react';
import StudentList from './components/StudentList';

function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: 'center', margin: '20px 0' }}>Student Profile Cards</h1>
      <StudentList />
    </div>
  );
}

export default App;