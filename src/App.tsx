import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SubmitFeedback from './pages/SubmitFeedback';
import ViewFeedback from './pages/ViewFeedback';
import AdminDashboard from './pages/AdminDashboard';
import LoginForm from './components/LoginForm';
import './styles/globals.css';

const App: React.FC = () => {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<SubmitFeedback />} />
          <Route path="/view-feedback" element={<ViewFeedback />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/login" element={<LoginForm />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;