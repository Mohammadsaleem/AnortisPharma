import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Login from './components/login';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './ProtectedRoute';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
        async function getAllStudents() {
      try {
        const response = await axios.get("http://localhost:5000/api/student");
        setStudents(response.data);
        console.log(response.data);
      } catch (error) {
        console.log(error);
      }
    }
    getAllStudents();
  }, []);

  function Home() {
    return (
      <div className="App">
        <Login />
        {students.map((student) => (
          <div key={student._id}>
            <h2>{student.stuName}</h2>
            <p>{student.email}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
