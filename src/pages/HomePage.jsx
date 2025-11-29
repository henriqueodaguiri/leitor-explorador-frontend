import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import './HomePage.css';

function HomePage() {
 
  const [usuario, setUsuario] = useState({});
  const [carregando, setCarregando] = useState(true);
  const [estatisticas, setEstatisticas] = useState({
    totalAvaliacoes: 0,
    mediaMaisAlta: 0,
    temAvaliacoes: false
  });
  const navigate = useNavigate();

  // Buscar dados do usuário e estatísticas

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        // Buscar dados do usuário
        const userData = JSON.parse(localStorage.getItem('usuario') || '{}');
        setUsuario(userData);

        // Buscar estatísticas das avaliações
        const response = await fetch('http://https://leitor-explorador-backend-1.onrender.com/api/avaliacoes/estatisticas', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          setEstatisticas({
            totalAvaliacoes: data.totalAvaliacoes || 0,
            mediaMaisAlta: data.mediaMaisAlta || 0,
            temAvaliacoes: data.temAvaliacoes || false
          });
        } else {
          console.error('Erro ao buscar estatísticas');
        }
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setCarregando(false);
      }
    };

    carregarDados();
  }, [navigate]);

  // Função para formatar a média
  const formatarMedia = (media) => {
    return media ? media.toFixed(1) : "0.0";
  };



  if (carregando) {
    return (
      <div className="home-container">
        <div className="loading">Carregando...</div>
      </div>
    );
  }
  

  return (
    <div className="home-container">
      {/* Barra de Navegação Lateral Modernizada */}
      <nav className="sidebar-nav">
        <div className="logo-container">
          <span className="logo-icon">🎓</span>
          <span className="logo-text">MetaProf</span>
        </div>
        
        <div className="user-profile-sidebar">
          <div className="user-avatar-sidebar">👤</div>
          <div className="user-info-sidebar">
            <span className="user-name">{usuario.nome.split(' ')[0]}</span>
            <span className="user-role">Educador</span>
          </div>
        </div>

        <ul className="nav-links">
          <li>
            <Link to="/home" className="nav-link">
              <span className="nav-icon">🏠</span>
              <span className="nav-text">Home</span>
            </Link>
          </li>
          <li>
            <Link to="/questionario" className="nav-link">
              <span className="nav-icon">📝</span>
              <span className="nav-text">Questinário</span>
            </Link>
          </li>
          <li>
            <Link to="/relatorio" className="nav-link">
              <span className="nav-icon">📈</span>
              <span className="nav-text">Relatórios</span>
            </Link>
          </li>
          <li>
                      <Link to="/sugestoes" className="nav-link">
                        <span className="nav-icon">💡</span>
                        <span className="nav-text">Sugestões</span>
                      </Link>
                    </li>
          <li>
            <Link to="/account" className="nav-link">
              <span className="nav-icon">⚙️</span>
              <span className="nav-text">Configurações</span>
            </Link>
          </li>
        </ul>

        <div className="nav-footer">
          <Link to="/about" className="nav-link">
            <span className="nav-icon">ℹ️</span>
            <span className="nav-text">Sobre</span>
          </Link>
          <Link to="/logout" className="nav-link signout">
            <span className="nav-icon">🚪</span>
            <span className="nav-text">Sair</span>
          </Link>
        </div>
      </nav>

      {/* Conteúdo Principal */}
      <main className="main-content">
        <header className="main-header">
          <div className="header-content">
            <div className="header-left">
              <h2>Bem-vindo(a), {usuario.nome || 'Usuário'}! 👋</h2>
              <p>Você está pronta para continuar sua jornada no MetaProf.</p>
            </div>
            
            <div className="header-stats"> {/* 👈 ADICIONE ESTA DIV */}
              <div className="stat-card">
                <div className="stat-icon">📝</div>
                <div className="stat-info">
                  <h4>{estatisticas.totalAvaliacoes}</h4>
                  <p>Avaliações</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-info">
                  <h4><strong>{formatarMedia(estatisticas.mediaMaisAlta)}</strong></h4>
                  <p>Média</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Conteúdo do Dashboard */}
        <div className="dashboard-content">
          

          {/* Ações Rápidas */}
          <div className="quick-actions">
            <h2>Ações Rápidas</h2>
            <div className="actions-grid">
              <Link to="/questionario" className="action-card">
                <span className="action-icon">➕</span>
                <h3>Novo Questionário</h3>
                <p>Criar nova avaliação metacognitiva</p>
              </Link>
              
              <Link to="/relatorio" className="action-card">
                <span className="action-icon">📊</span>
                <h3>Ver Relatórios</h3>
                <p>Analisar desempenho geral</p>
              </Link>
              
              
             
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default HomePage;