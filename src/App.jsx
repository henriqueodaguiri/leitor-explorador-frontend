import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import ConsentPage from './pages/ConsentPage'; // Importe a nova página de consentimento
import HomePage from './pages/HomePage'; // Se a HomePage for o próximo passo
import QuestionnairePage from './pages/QuestionnairePage';
import ReportPage from './pages/ReportPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import AboutPage from "./pages/AboutPage";
import AccountPage from "./pages/AccountPage";
import SuggestionsPage from "./pages/SuggestionsPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ConsentPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        <Route path="/home" element={<HomePage />} />
        <Route path="/questionario" element={<QuestionnairePage />} />
        <Route path="/relatorio" element={<ReportPage />} />
        <Route path="/sugestoes" element={<SuggestionsPage />} />

        <Route path="/about" element={<AboutPage />} />
        <Route path="/account" element={<AccountPage />} />

        <Route path="/classes" element={<div>Página de Classes em construção...</div>} />
        <Route path="/bookmarks" element={<div>Página de Bookmarks em construção...</div>} />
        <Route path="/messages" element={<div>Página de Mensagens em construção...</div>} />
        <Route path="/settings" element={<div>Página de Configurações em construção...</div>} />
        <Route path="/signout" element={<div>Página de Saída...</div>} />
        <Route path="*" element={<div>Página não encontrada (404)</div>} />
      </Routes>
    </Router>
  );
}

export default App;