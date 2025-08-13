import React, {useState} from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from '@mui/material';
import Header from './components/Header';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CreateSurvey from './pages/CreateSurvey';
import EditSurvey from './pages/EditSurvey';
import TakeSurvey from './pages/TakeSurvey';
import ViewResults from './pages/ViewResults';
import ProtectedRoute from './components/ProtectedRoute';

export default function App(){
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const onAuth = (user, token) => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
    setUser(user);
  };
  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    window.location = '/';
  };

  return (
    <Router>
      <Header user={user} logout={logout} />
      <Container maxWidth="md" sx={{mt:4}}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/register" element={<Register onAuth={onAuth} />} />
          <Route path="/login" element={<Login onAuth={onAuth} />} />
          <Route path="/create" element={<ProtectedRoute><CreateSurvey /></ProtectedRoute>} />
          <Route path="/edit/:id" element={<ProtectedRoute><EditSurvey /></ProtectedRoute>} />
          <Route path="/survey/:id" element={<ProtectedRoute><TakeSurvey /></ProtectedRoute>} />
          <Route path="/results/:id" element={<ViewResults />} />
        </Routes>
      </Container>
    </Router>
  );
}
