import React from "react";
import { Link } from "react-router-dom";
import "./../styles/AuthPages.css";

const ResetPasswordPage = () => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">🔑</div>
        <h2 className="auth-title">Reset sua senha</h2>
        <p className="auth-subtitle">
          Não se preocupe! Insira seu endereço de e-mail cadastrado e enviaremos um link seguro.
        </p>

        <input type="email" placeholder="your.email@school.edu" className="auth-input" />

        <button className="auth-button-primary">Enviar link de reset</button>
        <Link to="/login" style={{ display: "block", marginTop: "10px" }}>
          ← Voltar para o Login
        </Link>

        <p className="auth-footer-text">
            O link de redefinição expirará em 24 horas e só poderá ser usado uma vez.
        </p>
      </div>
    </div>
  );
};

export default ResetPasswordPage;