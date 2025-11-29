import React ,{ useState , useEffect} from "react";
import { Link, useNavigate } from "react-router-dom";
import "./../styles/AuthPages.css";

const LoginPage = () => {

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [termosAceitos, setTermosAceitos] = useState(true); 

  // 👇 Novo useEffect para limpar erro automaticamente
  useEffect(() => {
    if (erro) {
      const timer = setTimeout(() => {
        setErro("");
      }, 5000); // Some após 5 segundos

      return () => clearTimeout(timer); // Limpa o timer se o componente desmontar
    }
  }, [erro]); // Executa sempre que 'erro' mudar

  const handleLogin =  async () => {

    // Valida se os termos foram aceitos
    if (!termosAceitos) {
      setErro("Você precisa aceitar os termos de serviço");
      return;
    }

    setCarregando(true);
    setErro("");

    try {
      const response = await fetch("http://https://leitor-explorador-backend-1.onrender.com/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, senha }),
      });

      const data = await response.json();

      if (response.ok) {
        // Salva o token e dados do usuário
        localStorage.setItem("token", data.token);
        localStorage.setItem("usuario", JSON.stringify(data.usuario));
        
        // Redireciona para home
        navigate("/home");
      } else {
        setErro(data.error || "Erro ao fazer login");
      }
    } catch (error) {
      setErro("Erro de conexão com o servidor");
    } finally {
      setCarregando(false);
    }
  };

  const handleGuest = () => {
    navigate("/home"); // ou outra rota guest
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">🎓</div>
        <h2 className="auth-title">Bem-vindo(a) ao MetaProf</h2>
        <p className="auth-subtitle">
          Seu companheiro de ensino inteligente, projetado para ajudar educadores a criar avaliações envolventes.
        </p>

        <input type="email" placeholder="Entre com seu e-mail" className="auth-input" value={email}
          onChange={(e) => setEmail(e.target.value)} />
         {/* Campo de senha (NOVO) */}
        <input 
          type="password" 
          placeholder="Digite sua senha" 
          className="auth-input" 
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        {/*<input type="text" placeholder="Entre com seu nome completo" className="auth-input" />*/}

        {/* Mensagem de erro */}
        {erro && (
        <div className="erro-mensagem">
          {erro}
          <button 
            className="fechar-erro" 
            onClick={() => setErro("")} // 👈 Botão para fechar manualmente
          >
            ×
          </button>
        </div>
        )}

        <div className="auth-checkbox">
          <label>
            <input type="checkbox" 
            checked={termosAceitos} 
            onChange={(e) => setTermosAceitos(e.target.checked)}
            /> Eu concordo com os{" "}
            <a href="/terms">termos de serviço</a> e{" "}
            <a href="/privacy">política de privacidade</a>.
          </label>
        </div>

        {/* Mensagem de erro específica para termos */}
      {erro && !termosAceitos && (
        <div className="erro-mensagem">{erro}</div>
      )}

        <button 
          className="auth-button-primary" 
          onClick={handleLogin}
          disabled={carregando || !termosAceitos}
        >
          {carregando ? "Entrando..." : "Entrar"}
        </button>

        <button className="auth-button-secondary" onClick={handleGuest}>Continuar como convidado</button>

        {/* Links extras */}
        <div className="auth-links">
          <Link to="/register">Criar conta</Link> ·{" "}
          <Link to="/reset-password">Esqueceu a senha?</Link>
        </div>

        <p className="auth-footer-text">
          Secure & COPPA compliant · Trusted by 10,000+ educators
        </p>
      </div>
    </div>
  );
};

export default LoginPage;