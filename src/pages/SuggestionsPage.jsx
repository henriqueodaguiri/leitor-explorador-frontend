import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "./SuggestionsPage.css";

function SuggestionsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scores, setScores] = useState(null);
  const [usuario, setUsuario] = useState({});
  const [carregando, setCarregando] = useState(true);

  // Receber os scores da página de relatório e carregar dados do usuário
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

        // Receber scores da página de relatório
        if (location.state && location.state.scores) {
          setScores(location.state.scores);
        }

      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setCarregando(false);
      }
    };

    carregarDados();
  }, [location.state, navigate]);

  // Função para expandir/detalhar estratégias
  const toggleExpand = (targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.classList.toggle('hidden');
    }
  };

  // Função para favoritar estratégias
  const toggleFavorite = (event) => {
    const starIcon = event.currentTarget.querySelector('i');
    if (starIcon.classList.contains('fa-regular')) {
      starIcon.classList.remove('fa-regular');
      starIcon.classList.add('fa-solid', 'text-yellow-500');
    } else {
      starIcon.classList.remove('fa-solid', 'text-yellow-500');
      starIcon.classList.add('fa-regular');
    }
  };

  // Determinar nível de recomendação baseado nos scores (1=Baixo, 2=Médio, 3=Alto)
  const getNivelRecomendacao = (dimension) => {
    if (!scores) return 1;
    
    const score = scores[dimension];
    if (score <= 2) return 1;      // Baixo
    if (score <= 3.5) return 2;    // Médio
    return 3;                      // Alto
  };

  // Estrutura de dados atualizada com os textos científicos (apenas Planejamento, Monitoramento e Avaliação)
  const estrategias = {
    planejamento: [
      {
        id: 1,
        titulo: "Planejamento Antecipatório",
        descricao: "Prepare estratégias alternativas para lidar com diferentes perfis de alunos e cenários desafiadores.",
        nivel: 1,
        atividades: [
          "Elaborar um mini planejamento semanal com foco em um único objetivo de leitura",
          "Formular três perguntas metacognitivas antes de cada aula",
          "Testar uma atividade diagnóstica simples, como uma conversa inicial sobre o tema da leitura"
        ],
        leituras: [
          "FLAVELL, J. H. (1979). Metacognition and Cognitive Monitoring",
          "MORAES, M. C. (2008). O paradigma educacional emergente – Capítulo sobre reflexão e planejamento docente"
        ],
        detalheEstrategia: "Formular três perguntas metacognitivas antes de cada aula: O que quero que os alunos aprendam?, Como saberei se aprenderam?, Quais estratégias vou usar?"
      },
      {
        id: 2,
        titulo: "Objetivos SMART",
        descricao: "Estruture metas específicas, mensuráveis, alcançáveis, relevantes e temporais para as práticas de leitura e reflexão.",
        nivel: 2,
        atividades: [
          "Aplicar o modelo SMART para definir metas (específicas, mensuráveis, alcançáveis, relevantes e temporais)",
          "Criar roteiros de aula com espaços para autoavaliação após a execução",
          "Trocar planejamentos com outro colega e comparar estratégias"
        ],
        leituras: [
          "PERRENOUD, P. (1999). Dez novas competências para ensinar",
          "COSTA, A. L. & KALLICK, B. (2008). Learning and Leading with Habits of Mind – capítulos sobre autorregulação"
        ],
        detalheEstrategia: "Criar roteiros de aula com espaços para autoavaliação após a execução (elabore o planejamento prevendo momentos de pausa e ajuste, permitindo replanejar conforme o andamento das atividades)"
      },
      {
        id: 3,
        titulo: "Planejamento Integrado",
        descricao: "Conecte objetivos, estratégias e avaliações em um ciclo contínuo de aprimoramento da prática docente.",
        nivel: 3,
        atividades: [
          "Desenvolver um plano de ensino metacognitivo, integrando leitura, reflexão e avaliação contínua",
          "Implementar planejamento colaborativo com outros professores da escola",
          "Criar e compartilhar um banco de estratégias de leitura adaptadas aos diferentes estilos de aprendizagem"
        ],
        leituras: [
          "ZABALA, A. (1998). A prática educativa: como ensinar",
          "SCHÖN, D. (2000). Educando o profissional reflexivo"
        ],
        detalheEstrategia: "Desenvolver um plano de ensino metacognitivo, integrando leitura, reflexão e avaliação contínua (planeje suas aulas considerando a consciência dos alunos sobre o próprio aprender, promovendo autonomia e autorregulação)"
      }
    ],
    monitoramento: [
      {
        id: 1,
        titulo: "Observação Direcionada",
        descricao: "Observe o comportamento dos alunos durante a leitura e anote indícios de compreensão e engajamento.",
        nivel: 1,
        atividades: [
          "Observar o comportamento dos alunos durante atividades de leitura e registrar evidências em um caderno",
          "Usar cartões de dúvida e compreensão, onde os alunos anotam o que entenderam e o que ainda não compreenderam",
          "Criar uma tabela simples de observações rápidas sobre engajamento e participação"
        ],
        leituras: [
          "DAMIANI, M. F. (2008). Aprendizagem cooperativa: práticas em sala de aula",
          "VASCONCELLOS, C. S. (2014). Planejamento: projeto de ensino-aprendizagem e projeto político-pedagógico"
        ],
        detalheEstrategia: "Observar o comportamento dos alunos durante atividades de leitura e registrar evidências em um caderno (faça pequenas anotações sobre como os alunos lidam com dificuldades — isso ajuda a identificar padrões de aprendizagem)"
      },
      {
        id: 2,
        titulo: "Bilhetes de Saída",
        descricao: "Peça que os alunos escrevam, ao final da aula, uma frase sobre o que aprenderam ou o que ainda ficou em dúvida.",
        nivel: 2,
        atividades: [
          "Aplicar bilhetes de saída ao final das aulas de leitura",
          "Propor 'pensar em voz alta', em que os alunos verbalizam o raciocínio durante a leitura",
          "Criar planilhas reflexivas para acompanhar avanços de grupos de alunos"
        ],
        leituras: [
          "PARIS, S. G. & WINOGRAD, P. (1990). How metacognition can promote academic learning and instruction",
          "POZO, J. I. (2002). Aprendizes e mestres: a nova cultura da aprendizagem"
        ],
        detalheEstrategia: "Propor 'pensar em voz alta', em que os alunos verbalizam o raciocínio durante a leitura (promova momentos em que os alunos expressem o que estão pensando durante a leitura, revelando suas estratégias cognitivas)"
      },
      {
        id: 3,
        titulo: "Observação Sistemática",
        descricao: "Utilize instrumentos digitais ou planilhas reflexivas para registrar e analisar o progresso dos alunos ao longo das aulas.",
        nivel: 3,
        atividades: [
          "Utilizar ferramentas digitais de observação (Google Forms, Padlet, Miro) para coletar evidências de aprendizagem",
          "Implementar auto e coavaliação formativa entre alunos",
          "Participar de grupos de estudo para analisar práticas e dados de aprendizagem",
          "Reunir percepções de alunos, pares e coordenação sobre sua prática para ajustar o ensino e ampliar a consciência profissional"
        ],
        leituras: [
          "PERKINS, D. (1992). Smart Schools: Better Thinking and Learning for Every Child",
          "LUCKESI, C. C. (2011). Avaliação da aprendizagem escolar – capítulos sobre acompanhamento formativo"
        ]
      }
    ],
    avaliacao: [
      {
        id: 1,
        titulo: "Diário Reflexivo",
        descricao: "Registre brevemente, após cada aula, o que funcionou e o que pode ser aprimorado em suas práticas de leitura.",
        nivel: 1,
        atividades: [
          "Registrar após cada aula o que deu certo e o que precisa ser ajustado",
          "Fazer autoquestionamentos semanais sobre a aprendizagem dos alunos e as estratégias utilizadas",
          "Solicitar feedback verbal dos alunos sobre as aulas"
        ],
        leituras: [
          "IMBERNÓN, F. (2010). Formação docente e profissional: formar-se para a mudança e a incerteza",
          "NÓVOA, A. (1992). Os professores e a sua formação"
        ],
        detalheEstrategia: "Registrar após cada aula o que deu certo e o que precisa ser ajustado (diário reflexivo docente - reflita: Como minhas escolhas didáticas impactaram a compreensão dos alunos hoje?)"
      },
      {
        id: 2,
        titulo: "Autoanálise por Vídeo",
        descricao: "Grave um trecho da sua aula e analise seu desempenho, observando intervenções e interações com os alunos.",
        nivel: 2,
        atividades: [
          "Gravar um trecho da própria aula e realizar autoanálise por vídeo",
          "Participar de rodas de conversa reflexivas com colegas sobre práticas pedagógicas",
          "Criar indicadores pessoais de sucesso (ex.: engajamento dos alunos, clareza das instruções, progressos observados)"
        ],
        leituras: [
          "ALARCÃO, I. (2003). Professores reflexivos em uma escola reflexiva",
          "LIBÂNEO, J. C. (2012). Didática – seções sobre reflexão e prática pedagógica"
        ],
        detalheEstrategia: "Participar de rodas de conversa reflexivas com colegas sobre práticas pedagógicas (compartilhe práticas e desafios com outros professores para ampliar sua reflexão e construir soluções conjuntas)"
      },
      {
        id: 3,
        titulo: "Feedback 360°",
        descricao: "Colete devolutivas de alunos, colegas e supervisores para analisar seu impacto pedagógico e aperfeiçoar o ensino.",
        nivel: 3,
        atividades: [
          "Aplicar feedback 360° com alunos, colegas e coordenação",
          "Elaborar relatórios reflexivos conectando resultados de aprendizagem às estratégias didáticas",
          "Promover sessões de metarreflexão docente (reflexão sobre o próprio processo de refletir)"
        ],
        leituras: [
          "ZEICHNER, K. M. (1993). A formação reflexiva de professores",
          "FREIRE, P. (1996). Pedagogia da Autonomia – capítulos sobre prática reflexiva e ética docente"
        ],
        detalheEstrategia: "Elaborar relatórios reflexivos conectando resultados de aprendizagem às estratégias didáticas (relacione os resultados dos alunos às suas estratégias, identificando como o ensino e a aprendizagem se retroalimentam)"
      }
    ]
  };

  if (carregando) {
    return (
      <div className="suggestions-container">
        <div className="loading">Carregando recomendações...</div>
      </div>
    );
  }

  return (
    <div className="suggestions-container">
      {/* Sidebar idêntica à Home */}
      <nav className="sidebar-nav">
        <div className="logo-container">
          <span className="logo-icon">🎓</span>
          <span className="logo-text">MetaProf</span>
        </div>
        
        <div className="user-profile-sidebar">
          <div className="user-avatar-sidebar">
            {usuario.nome ? usuario.nome.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="user-info-sidebar">
            <span className="user-name">{usuario.nome?.split(' ')[0] || 'Usuário'}</span>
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
              <span className="nav-text">Questionário</span>
            </Link>
          </li>
          <li>
            <Link to="/relatorio" className="nav-link">
              <span className="nav-icon">📊</span>
              <span className="nav-text">Relatórios</span>
            </Link>
          </li>
          <li>
            <Link to="/sugestoes" className="nav-link ">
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
          <Link to="/sobre" className="nav-link">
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
      <main className="suggestions-main">
        <header className="suggestions-header">
          <div className="header-content">
            <div className="header-left">
              <h2>Minhas Recomendações Pedagógicas</h2>
              <p>Estratégias personalizadas baseadas no seu perfil metacognitivo</p>
              
              {/* Exibir scores se disponíveis - AGORA MAIS SIMPLES */}
              {scores && (
                <div className="scores-display">
                  <div className="score-badge planejamento">
                    <strong>Planejamento:</strong> {scores.planejamento}
                  </div>
                  <div className="score-badge monitoramento">
                    <strong>Monitoramento:</strong> {scores.monitoramento}
                  </div>
                  <div className="score-badge avaliacao">
                    <strong>Avaliação:</strong> {scores.avaliacao}
                  </div>
                </div>
              )}
            </div>
            
            {/* REMOVIDOS OS CARDS DE ESTATÍSTICAS */}
          </div>
        </header>

        <div className="recommendations-content">
          <div className="dimensions-grid">
            {Object.entries(estrategias).map(([dimensao, estrategiasDimensao]) => {
              const nivelRecomendado = getNivelRecomendacao(dimensao);
              
              return (
                <div key={dimensao} className="dimension-section">
                  <div className="dimension-header">
                    <div className={`dimension-icon ${dimensao}-icon`}>
                      <i className={`fa-solid ${
                        dimensao === 'planejamento' ? 'fa-calendar-days' :
                        dimensao === 'monitoramento' ? 'fa-chart-line' :
                        'fa-magnifying-glass'
                      }`}></i>
                    </div>
                    <div className="dimension-info">
                      <h3 className="dimension-title">
                        {dimensao.charAt(0).toUpperCase() + dimensao.slice(1)}
                      </h3>
                      <p className="dimension-subtitle">
                        {dimensao === 'planejamento' && 'Preparação estratégica'}
                        {dimensao === 'monitoramento' && 'Avaliação contínua'}
                        {dimensao === 'avaliacao' && 'Reflexão e melhoria'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="strategies-list">
                    {estrategiasDimensao.map((estrategia) => {
                      const isRecomendado = estrategia.nivel === nivelRecomendado;
                      
                      return (
                        <div 
                          key={estrategia.id}
                          className={`strategy-card ${isRecomendado ? 'recommended' : ''}`}
                        >
                          <div className="strategy-header">
                            <div className="strategy-title-section">
                              <span className={`nivel-badge nivel-${estrategia.nivel}`}>
                                {estrategia.nivel === 1 ? 'Baixo' : 
                                 estrategia.nivel === 2 ? 'Médio' : 'Alto'}
                              </span>
                              <h4 className="strategy-title">{estrategia.titulo}</h4>
                            </div>
                            <button 
                              className="favorite-btn"
                              onClick={toggleFavorite}
                            >
                              <i className="fa-regular fa-star"></i>
                            </button>
                          </div>
                          
                          <p className="strategy-description">{estrategia.descricao}</p>
                          
                          <button 
                            className="expand-btn"
                            onClick={() => toggleExpand(`${dimensao}-detail-${estrategia.id}`)}
                          >
                            <i className="fa-solid fa-chevron-down mr-1"></i>
                            Ver detalhes completos
                          </button>
                          
                          <div 
                            id={`${dimensao}-detail-${estrategia.id}`}
                            className="strategy-details hidden"
                          >
                            {estrategia.detalheEstrategia && (
                              <div className="detalhe-estrategia">
                                <strong>Estratégia Detalhada:</strong>
                                <p>{estrategia.detalheEstrategia}</p>
                              </div>
                            )}
                            
                            <div className="atividades-section">
                              <strong>Atividades Recomendadas:</strong>
                              <ul>
                                {estrategia.atividades.map((atividade, index) => (
                                  <li key={index}>{atividade}</li>
                                ))}
                              </ul>
                            </div>
                            
                            <div className="leituras-section">
                              <strong>Leituras Recomendadas:</strong>
                              <ul>
                                {estrategia.leituras.map((leitura, index) => (
                                  <li key={index}>{leitura}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ações de Navegação */}
        <div className="suggestions-actions">
          <button 
            className="nav-button secondary"
            onClick={() => navigate("/relatorio")}
          >
            <i className="fa-solid fa-arrow-left mr-2"></i>
            Voltar ao Relatório
          </button>
          <button 
            className="nav-button primary"
            onClick={() => navigate("/questionario")}
          >
            <i className="fa-solid fa-clipboard-question mr-2"></i>
            Nova Avaliação
          </button>
          
        </div>
      </main>
    </div>
  );
}

export default SuggestionsPage;