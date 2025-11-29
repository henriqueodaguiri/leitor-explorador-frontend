import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./../styles/AuthPages.css";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [carregando, setCarregando] = useState(false);
  const [erroGeral, setErroGeral] = useState("");
  const [errosSenha, setErrosSenha] = useState({
    senha: "",
    confirmar_senha: ""
  });
  const [termosAceitos, setTermosAceitos] = useState(true);
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    nome_escola: "",
    senha: "",
    confirmar_senha: ""
  });

  // 👇 Valida automaticamente quando as senhas mudam
  useEffect(() => {
    if (formData.senha || formData.confirmar_senha) {
      validarSenhas();
    }
  }, [formData.senha, formData.confirmar_senha]);

  // 👇 Validação específica para senhas
  const validarSenhas = () => {
    const novosErros = { senha: "", confirmar_senha: "" };

    // Validação da senha
    if (!formData.senha) {
      novosErros.senha = "Senha é obrigatória";
    } else if (formData.senha.length < 6) {
      novosErros.senha = "Senha deve ter pelo menos 6 caracteres";
    }

    // Validação da confirmação
    if (!formData.confirmar_senha) {
      novosErros.confirmar_senha = "Confirme sua senha";
    } else if (formData.senha !== formData.confirmar_senha) {
      novosErros.confirmar_senha = "As senhas não coincidem";
    } else {
      novosErros.confirmar_senha = ""; // Limpa quando coincidem
    }

    setErrosSenha(novosErros);
    
    // Retorna true se não houver erros
    return novosErros.senha === "" && novosErros.confirmar_senha === "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setErroGeral("");

    // 👇 Valida se os termos foram aceitos
    if (!termosAceitos) {
      setErroGeral("Você precisa aceitar os termos de serviço");
      return;
    }

    // 👇 Valida as senhas antes de enviar
    if (!validarSenhas()) {
      setErroGeral("Por favor, corrija os erros nas senhas");
      return;
    }

    setCarregando(true);
    
    try {
      const response = await fetch("http://https://leitor-explorador-backend-1.onrender.com/api/auth/registrar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("usuario", JSON.stringify(data.usuario));
        navigate("/home");
      } else {
        setErroGeral(data.error || "Erro ao criar conta");
      }
    } catch (error) {
      setErroGeral("Erro de conexão com o servidor");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">🎓</div>
        <h2 className="auth-title">Crie sua conta MetaProf</h2>
        <p className="auth-subtitle">
          Junte-se a milhares de educadores que estão transformando suas salas de aula com avaliações inteligentes.
        </p>

        {erroGeral && <div className="erro-mensagem">{erroGeral}</div>}

        <form onSubmit={handleRegister}>
          <input
            type="text"
            name="nome"
            placeholder="Nome completo"
            className="auth-input"
            value={formData.nome}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="E-mail"
            className="auth-input"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="nome_escola"
            placeholder="Nome da escola (opcional)"
            className="auth-input"
            value={formData.nome_escola}
            onChange={handleChange}
          />

          {/* Campo de Senha com Validação */}
          <div className="campo-container">
            <input
              type="password"
              name="senha"
              placeholder="Crie uma senha forte"
              className={`auth-input ${errosSenha.senha ? 'input-erro' : ''}`}
              value={formData.senha}
              onChange={handleChange}
              required
            />
            {errosSenha.senha && (
              <span className="erro-campo">{errosSenha.senha}</span>
            )}
          </div>

          {/* Campo de Confirmação com Validação */}
          <div className="campo-container">
            <input
              type="password"
              name="confirmar_senha"
              placeholder="Confirme sua senha"
              className={`auth-input ${errosSenha.confirmar_senha ? 'input-erro' : ''}`}
              value={formData.confirmar_senha}
              onChange={handleChange}
              required
            />
            {errosSenha.confirmar_senha && (
              <span className="erro-campo">{errosSenha.confirmar_senha}</span>
            )}
            
          </div>

          <div className="auth-checkbox">
            <label>
              <input 
                type="checkbox" 
                checked={termosAceitos}
                onChange={(e) => setTermosAceitos(e.target.checked)}
              />
              Eu concordo com os{" "}
              <a href="/terms">termos de serviço</a> e{" "}
              <a href="/privacy">política de privacidade</a>.
            </label>
          </div>

          <button 
            type="submit" 
            className="auth-button-primary" 
            disabled={carregando || !termosAceitos}
          >
            {carregando ? "Criando conta..." : "Criar conta"}
          </button>
        </form>
        
        <p className="auth-footer-text">
          Já possui uma conta? <Link to="/login">Entrar</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;