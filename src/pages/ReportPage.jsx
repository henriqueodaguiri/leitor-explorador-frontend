import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ReportPage.css";

function ReportPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [avaliacaoSelecionada, setAvaliacaoSelecionada] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [cardsExpandidos, setCardsExpandidos] = useState({});

  // Dados do estado (se vierem do questionário)
  const { calculatedScores } = location.state || {};

  // Buscar avaliações do backend
  useEffect(() => {
    const buscarAvaliacoes = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        const response = await fetch('http://https://leitor-explorador-backend-1.onrender.com/api/avaliacoes', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) {
          throw new Error('Erro ao buscar avaliações');
        }

        const data = await response.json();
        
        // Ordenar por data/hora mais recente primeiro
        const avaliacoesOrdenadas = data.sort((a, b) => 
          new Date(b.criado_em) - new Date(a.criado_em)
        );
        
        setAvaliacoes(avaliacoesOrdenadas);
        
        // Selecionar a avaliação mais recente por padrão
        if (avaliacoesOrdenadas.length > 0) {
          setAvaliacaoSelecionada(avaliacoesOrdenadas[0]);
        }
      } catch (error) {
        console.error('Erro:', error);
        setErro('Erro ao carregar avaliações');
      } finally {
        setCarregando(false);
      }
    };

    if (!calculatedScores) {
      buscarAvaliacoes();
    } else {
      setCarregando(false);
    }
  }, [calculatedScores, navigate]);

  // Converter dados do backend para o formato do frontend
  const converterDadosBackend = (avaliacao) => {
    return {
      planejamento: avaliacao.planejamento_media,
      monitoramento: avaliacao.monitoramento_media,
      avaliacao: avaliacao.avaliacao_media
    };
  };

  // Função para formatar data e hora
  const formatarDataHora = (dataString) => {
    const data = new Date(dataString);
    return {
      data: data.toLocaleDateString('pt-BR'),
      hora: data.toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      dataCompleta: data.toLocaleString('pt-BR')
    };
  };

  const classificarNivel = (media) => {
    if (media >= 4) return 'Alta';
    if (media >= 3) return 'Média';
    return 'Baixa';
  };

  // Textos de interpretação fornecidos pela professora
  const textosInterpretacao = {
    planejamento: {
      baixo: {
        resumido: "Demonstra pouca sistematização no planejamento das práticas de leitura, atuando de forma mais intuitiva.",
        detalhado: "O resultado indica que o professor ainda não estrutura de forma clara o planejamento das estratégias de leitura. As ações costumam ser espontâneas ou pouco articuladas com objetivos específicos. Recomenda-se fortalecer o uso intencional da metacognição no planejamento, definindo metas claras, selecionando estratégias de leitura adequadas ao objetivo e prevendo instrumentos de acompanhamento da compreensão dos alunos."
      },
      medio: {
        resumido: "Apresenta organização parcial do planejamento, com definição de algumas metas e estratégias de leitura.",
        detalhado: "O professor demonstra consciência moderada na elaboração das práticas de leitura, estabelecendo certos objetivos e escolhendo algumas estratégias adequadas. Ainda há espaço para aprimorar a coerência entre metas, estratégias e avaliação, ampliando o repertório de recursos didáticos e prevendo momentos de reflexão com os alunos sobre o processo de leitura."
      },
      alto: {
        resumido: "Planeja as atividades de leitura com clareza, intencionalidade e foco no desenvolvimento metacognitivo dos alunos.",
        detalhado: "O professor revela alta competência em planejamento metacognitivo, articulando objetivos, estratégias e formas de acompanhamento. Demonstra capacidade de antecipar dificuldades, propor intervenções adequadas e fomentar a autorregulação dos alunos durante as práticas de leitura. Mantém coerência entre o que planeja, executa e avalia, promovendo aprendizagens significativas."
      }
    },
    monitoramento: {
      baixo: {
        resumido: "Apresenta pouca observação e registro das ações durante o processo de ensino e aprendizagem da leitura.",
        detalhado: "O professor monitora de forma limitada o andamento das atividades e o envolvimento dos alunos nas estratégias de leitura. Recomenda-se desenvolver práticas de acompanhamento contínuo, como observações sistemáticas, anotações reflexivas e feedbacks formativos, para compreender melhor o progresso dos alunos e ajustar o ensino conforme as necessidades identificadas."
      },
      medio: {
        resumido: "Monitora parcialmente o processo de leitura, reconhecendo alguns avanços e dificuldades dos alunos.",
        detalhado: "O professor demonstra atenção moderada ao acompanhamento das práticas de leitura, sendo capaz de perceber alguns resultados, mas sem manter um registro contínuo ou um processo reflexivo mais estruturado. É importante investir em estratégias de observação intencional e análise de evidências, como rubricas, portfólios e registros reflexivos, que favorecem a autorregulação docente e discente."
      },
      alto: {
        resumido: "Realiza monitoramento sistemático e reflexivo, ajustando o ensino conforme as evidências de aprendizagem.",
        detalhado: "O professor mantém um monitoramento ativo e intencional das práticas de leitura, analisando as respostas dos alunos e adaptando estratégias em tempo real. Demonstra capacidade de refletir sobre o próprio ensino, promovendo ajustes contínuos e criando espaços para que os alunos também monitorem suas compreensões. Essa postura favorece a autonomia e a metacognição no processo educativo."
      }
    },
    avaliacao: {
      baixo: {
        resumido: "A reflexão sobre os resultados das práticas de leitura é limitada ou pouco sistematizada.",
        detalhado: "O professor realiza poucas ações de autoavaliação pedagógica relacionadas às atividades de leitura, o que dificulta a identificação de pontos fortes e fragilidades das estratégias aplicadas. Recomenda-se incorporar momentos regulares de avaliação reflexiva, analisando os resultados obtidos e buscando formas de aperfeiçoar o processo de ensino e aprendizagem."
      },
      medio: {
        resumido: "Avalia parcialmente as práticas de leitura, reconhecendo aspectos que funcionaram, mas sem aprofundar as causas dos resultados.",
        detalhado: "O professor demonstra reflexão intermediária sobre suas práticas, identificando alguns elementos que contribuíram para o sucesso ou insucesso das atividades. Para avançar, é importante adotar instrumentos de autoavaliação sistemática e promover momentos de reflexão coletiva com os alunos, buscando compreender as relações entre estratégias, compreensão e resultados."
      },
      alto: {
        resumido: "Realiza avaliação crítica e consistente das práticas de leitura, promovendo melhorias contínuas no processo de ensino.",
        detalhado: "O professor demonstra alta competência avaliativa, refletindo criticamente sobre as estratégias adotadas, os resultados obtidos e as aprendizagens dos alunos. Utiliza os dados da avaliação para replanejar suas ações e aperfeiçoar continuamente as práticas pedagógicas, articulando os resultados à promoção da autonomia e da metacognição dos estudantes."
      }
    }
  };

  // Função para obter o texto de interpretação baseado na dimensão e score
  const obterInterpretacao = (dimension, score) => {
    const nivel = score <= 2 ? 'baixo' : score <= 3.5 ? 'medio' : 'alto';
    return textosInterpretacao[dimension][nivel];
  };

  // Função para alternar a expansão do card
  const toggleExpansaoCard = (dimension) => {
    setCardsExpandidos(prev => ({
      ...prev,
      [dimension]: !prev[dimension]
    }));
  };

  // Função para selecionar uma avaliação do histórico
  const selecionarAvaliacao = (avaliacao) => {
    setAvaliacaoSelecionada(avaliacao);
  };

  // Função para navegar para sugestões
  const navegarParaSugestoes = () => {
    const dadosExibicao = calculatedScores || 
      (avaliacaoSelecionada ? converterDadosBackend(avaliacaoSelecionada) : null);
    
    if (dadosExibicao) {
      navigate("/sugestoes", { 
        state: { scores: dadosExibicao } 
      });
    }
  };

  // Função para imprimir o histórico completo
  const imprimirHistoricoCompleto = () => {
    const conteudoImpressao = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Histórico Completo de Avaliações</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          h1 { color: #2c3e50; text-align: center; border-bottom: 2px solid #3498db; padding-bottom: 10px; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          th { background: #3498db; color: white; padding: 12px; text-align: center; border: 1px solid #2980b9; }
          td { padding: 10px; text-align: center; border: 1px solid #ddd; }
          tr:nth-child(even) { background: #f8f9fa; }
          .resumo { margin-top: 30px; padding: 20px; background: #f8f9fa; border-left: 4px solid #3498db; }
          .nivel-alta { color: #2ecc71; font-weight: bold; }
          .nivel-media { color: #f1c40f; font-weight: bold; }
          .nivel-baixa { color: #e74c3c; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>Histórico Completo de Avaliações</h1>
        <table>
          <thead>
            <tr>
              <th>Data/Hora</th>
              <th>Planejamento</th>
              <th>Monitoramento</th>
              <th>Avaliação</th>
              <th>Nível Geral</th>
            </tr>
          </thead>
          <tbody>
            ${avaliacoes.map((avaliacao, index) => {
              const nivelGeral = classificarNivel(
                (avaliacao.planejamento_media + avaliacao.monitoramento_media + avaliacao.avaliacao_media) / 3
              );
              const classeNivel = `nivel-${nivelGeral.toLowerCase()}`;
              
              return `
                <tr>
                  <td>${new Date(avaliacao.criado_em).toLocaleString('pt-BR')}</td>
                  <td>${avaliacao.planejamento_media}<br><small>(${classificarNivel(avaliacao.planejamento_media)})</small></td>
                  <td>${avaliacao.monitoramento_media}<br><small>(${classificarNivel(avaliacao.monitoramento_media)})</small></td>
                  <td>${avaliacao.avaliacao_media}<br><small>(${classificarNivel(avaliacao.avaliacao_media)})</small></td>
                  <td class="${classeNivel}">${nivelGeral}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
        <div class="resumo">
          <h3>Resumo do Histórico</h3>
          <p><strong>Total de avaliações:</strong> ${avaliacoes.length}</p>
          <p><strong>Período:</strong> ${new Date(avaliacoes[avaliacoes.length-1].criado_em).toLocaleDateString('pt-BR')} 
             a ${new Date(avaliacoes[0].criado_em).toLocaleDateString('pt-BR')}</p>
          <p><strong>Última avaliação:</strong> ${new Date(avaliacoes[0].criado_em).toLocaleString('pt-BR')}</p>
        </div>
      </body>
      </html>
    `;

    const janelaImpressao = window.open('', '_blank');
    janelaImpressao.document.write(conteudoImpressao);
    janelaImpressao.document.close();
    janelaImpressao.focus();
    
    setTimeout(() => {
      janelaImpressao.print();
      // janelaImpressao.close(); // Opcional: fechar após imprimir
    }, 500);
  };

  if (carregando) {
    return (
      <div className="report-container">
        <h1>Relatório de Resultados</h1>
        <div className="loading">Carregando...</div>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="report-container">
        <h1>Relatório de Resultados</h1>
        <p className="erro">{erro}</p>
        <button className="home-button" onClick={() => navigate("/home")}>
          Voltar à Home
        </button>
      </div>
    );
  }

  // Dados para exibir (prioridade: dados do questionário > avaliação selecionada)
  const dadosExibicao = calculatedScores || 
    (avaliacaoSelecionada ? converterDadosBackend(avaliacaoSelecionada) : null);

  if (!dadosExibicao && avaliacoes.length === 0) {
    return (
      <div className="report-container">
        <h1>Relatório de Resultados</h1>
        <p>Nenhum resultado encontrado. Preencha o questionário primeiro.</p>
        <button className="questionario-button" onClick={() => navigate("/questionario")}>
          Ir para Questionário
        </button>
        <button className="home-button" onClick={() => navigate("/home")}>
          Voltar à Home
        </button>
      </div>
    );
  }

  return (
    <div className="report-layout">
      {/* Sidebar do Histórico */}
      {avaliacoes.length > 0 && (
        <div className="historico-sidebar">
          <div className="sidebar-header">
            <h3>📈 Histórico</h3>
            <span className="total-avaliacoes">{avaliacoes.length} avaliações</span>
          </div>
          
          {/* BOTÃO DE IMPRIMIR HISTÓRICO */}
          <div className="sidebar-actions">
            <button 
              className="btn-imprimir-historico"
              onClick={imprimirHistoricoCompleto}
              disabled={avaliacoes.length === 0}
            >
              🖨️ Imprimir Histórico Completo
            </button>
          </div>
          
          <div className="lista-historico-compacta">
            {avaliacoes.map((avaliacao, index) => {
              const { data, hora } = formatarDataHora(avaliacao.criado_em);
              const isSelecionada = avaliacaoSelecionada && 
                avaliacaoSelecionada.id === avaliacao.id;
              
              return (
                <div 
                  key={avaliacao.id || index}
                  className={`item-historico-compacto ${isSelecionada ? 'ativo' : ''}`}
                  onClick={() => selecionarAvaliacao(avaliacao)}
                >
                  <div className="historico-info">
                    <span className="historico-data">{data}</span>
                    <span className="historico-hora">{hora}</span>
                    {index === 0 && <span className="tag-recente">⭐</span>}
                  </div>
                  <div className="historico-pontuacao">
                    <span>P: {avaliacao.planejamento_media}</span>
                    <span>M: {avaliacao.monitoramento_media}</span>
                    <span>A: {avaliacao.avaliacao_media}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Conteúdo Principal */}
      <div className="conteudo-principal">
        <div className="report-container">
          <h1>Relatório de Resultados</h1>
          
          {/* Cabeçalho com informações da avaliação selecionada */}
          {avaliacaoSelecionada && (
            <div className="avaliacao-info">
              <h2>
                📊 Avaliação de {formatarDataHora(avaliacaoSelecionada.criado_em).dataCompleta}
                {avaliacoes.findIndex(a => a.id === avaliacaoSelecionada.id) === 0 && (
                  <span className="tag-recente">Mais Recente</span>
                )}
              </h2>
            </div>
          )}

          {calculatedScores && (
            <div className="avaliacao-info">
              <h2>📊 Resultado da Avaliação Atual</h2>
            </div>
          )}

          <div className="scores-section">
            {Object.entries(dadosExibicao).map(([dimension, score]) => {
              const value = parseFloat(score);
              let levelClass = "medium";
              if (value <= 2) levelClass = "low";
              else if (value > 3.5) levelClass = "high";

              const interpretacao = obterInterpretacao(dimension, value);
              const isExpandido = cardsExpandidos[dimension];

              return (
                <div key={dimension} className={`score-card ${levelClass}`}>
                  <div className="score-card-header">
                    <h3>{dimension.toUpperCase()}</h3>
                    <div className="score-value">{score}</div>
                    <p className="nivel-info">
                      <strong>Nível:</strong> {classificarNivel(value)}
                    </p>
                  </div>
                  
                  {/* Botão para expandir/retrair */}
                  <button 
                    className="expand-btn"
                    onClick={() => toggleExpansaoCard(dimension)}
                  >
                    {isExpandido ? (
                      <>
                        <i className="fa-solid fa-chevron-up mr-1"></i>
                        Ver menos
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-chevron-down mr-1"></i>
                        Ver interpretação completa
                      </>
                    )}
                  </button>
                  
                  {/* Textos de Interpretação (aparecem apenas quando expandido) */}
                  {isExpandido && (
                    <div className="interpretacao-section">
                      <div className="interpretacao-resumida">
                        <strong>Resumido:</strong>
                        <p>{interpretacao.resumido}</p>
                      </div>
                      <div className="interpretacao-detalhada">
                        <strong>Detalhado:</strong>
                        <p>{interpretacao.detalhado}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="report-actions">
            <button className="print-button" onClick={() => window.print()}>
              Imprimir / Salvar PDF
            </button>
            
            <button 
              className="suggestions-button" 
              onClick={navegarParaSugestoes}
            >
              💡 Ver Sugestões
            </button>
            
            <button className="questionario-button" onClick={() => navigate("/questionario")}>
              Nova Avaliação
            </button>
            <button className="home-button" onClick={() => navigate("/home")}>
              Voltar à Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportPage;