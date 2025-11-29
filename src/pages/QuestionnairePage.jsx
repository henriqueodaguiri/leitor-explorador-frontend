import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RatingScale from '../components/RatingScale';
import './QuestionnairePage.css';

const questionnaireData = [
  {
    id: "planejamento",
    title: "DIMENSÃO 1 – PLANEJAMENTO",
    items: [
      { id: "p1", text: "Eu defino metas de aprendizagem para minhas aulas." },
      { id: "p2", text: "Eu antecipo os desafios que meus alunos podem ter com o conteúdo." },
      { id: "p3", text: "Eu seleciono estratégias de ensino com base nos objetivos da aula." },
      { id: "p4", text: "Eu organizo o tempo de forma a contemplar diferentes ritmos de aprendizagem." },
      { id: "p5", text: "Eu ajusto meu plano de aula considerando o que já sei sobre meus alunos." },
    ],
  },
  {
    id: "monitoramento",
    title: "DIMENSÃO 2 – MONITORAMENTO",
    items: [
      { id: "m1", text: "Durante a aula, observo se os alunos estão compreendendo o conteúdo." },
      { id: "m2", text: "Faço perguntas estratégicas para verificar a aprendizagem dos alunos em tempo real." },
      { id: "m3", text: "Reajusto minha explicação quando percebo que os alunos estão com dúvidas." },
      { id: "m4", text: "Presto atenção nas reações dos alunos para adaptar minha abordagem." },
      { id: "m5", text: "Avalio continuamente se as atividades propostas estão funcionando como esperado." },
    ],
  },
  {
    id: "avaliacao",
    title: "DIMENSÃO 3 – AVALIAÇÃO",
    items: [
      { id: "a1", text: "Após a aula, reflito sobre o que funcionou bem e o que pode ser melhorado." },
      { id: "a2", text: "Considero o desempenho dos alunos para revisar minhas práticas." },
      { id: "a3", text: "Faço autoavaliações sobre minha atuação como professora/professor." },
      { id: "a4", text: "Identifico se os objetivos de aprendizagem foram alcançados." },
      { id: "a5", text: "Uso os resultados da aula para planejar intervenções futuras." },
    ],
  },
];

function QuestionnairePage() {
  const [answers, setAnswers] = useState({});
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const currentDimension = questionnaireData[currentStep];

  const handleAnswerChange = (questionId, value) => {
    setAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionId]: value,
    }));
  };

const handleSubmit = async (event) => {
  event.preventDefault();
  const totalQuestions = questionnaireData.reduce((acc, dim) => acc + dim.items.length, 0);
  const answeredQuestions = Object.keys(answers).length;

  if (answeredQuestions < totalQuestions) {
    alert(`Por favor, responda a todas as ${totalQuestions} perguntas antes de finalizar. Você respondeu ${answeredQuestions}.`);
    return;
  }

  try {
    // Preparar dados para enviar ao backend
    const respostasParaBackend = {
      planejamento: questionnaireData[0].items.map(item => answers[item.id] || 0),
      monitoramento: questionnaireData[1].items.map(item => answers[item.id] || 0),
      avaliacao: questionnaireData[2].items.map(item => answers[item.id] || 0)
    };

    // Enviar para o backend
    const response = await fetch('http://https://leitor-explorador-backend-1.onrender.com/api/avaliacoes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(respostasParaBackend)
    });

    if (!response.ok) {
      throw new Error('Erro ao salvar avaliação');
    }

    const data = await response.json();

    // Calcular médias para exibir no frontend (opcional)
    const calculateDimensionScores = () => {
      const scores = {};
      questionnaireData.forEach(dimension => {
        let dimTotal = 0;
        let dimCount = 0;
        dimension.items.forEach(item => {
          if (answers[item.id] !== undefined) {
            dimTotal += answers[item.id];
            dimCount++;
          }
        });
        scores[dimension.id] = dimCount > 0 ? (dimTotal / dimCount).toFixed(2) : 0;
      });
      return scores;
    };

    const calculatedScores = calculateDimensionScores();
    
    // Navegar para relatório com dados do backend
    navigate('/relatorio', { 
      state: { 
        answers, 
        calculatedScores,
        resultadosBackend: data.resultados // Dados calculados pelo backend
      } 
    });

  } catch (error) {
    console.error('Erro:', error);
    alert('Erro ao salvar avaliação. Tente novamente.');
  }
};

  const allQuestionsAnswered =
    Object.keys(answers).length ===
    questionnaireData.reduce((acc, dim) => acc + dim.items.length, 0);

  return (
    <div className="questionnaire-page-container">
      <div className="questionnaire-card">
        <h1 className="questionnaire-title">Questionário MAIT</h1>
        <p className="questionnaire-instructions">
          Leia atentamente cada uma das afirmações abaixo e assinale o número que melhor representa
          com que frequência você age dessa forma em sua prática docente.
        </p>

        <div className="scale-legend">
          <span>1: Nunca</span>
          <span>2: Raramente</span>
          <span>3: Às vezes</span>
          <span>4: Frequentemente</span>
          <span>5: Sempre</span>
        </div>

        <div className="progress-indicator">
          Etapa {currentStep + 1} de {questionnaireData.length}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="dimension-section">
            <h2 className="dimension-title">{currentDimension.title}</h2>
            {currentDimension.items.map((item) => (
              <div key={item.id} className="question-item">
                <p className="question-text">{item.text}</p>
                <RatingScale
                  name={item.id}
                  value={answers[item.id] || 0}
                  onChange={(e) =>
                    handleAnswerChange(item.id, parseInt(e.target.value))
                  }
                />
              </div>
            ))}
          </div>

          <div className="navigation-buttons">
            {currentStep > 0 && (
              <button
                type="button"
                onClick={() => setCurrentStep((s) => s - 1)}
                className="back-button"
              >
                Voltar
              </button>
            )}

            {currentStep < questionnaireData.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep((s) => s + 1)}
                className="next-button"
              >
                Próximo
              </button>
            ) : (
              <button
                type="submit"
                className="submit-button"
                disabled={!allQuestionsAnswered}
              >
                Finalizar Questionário
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default QuestionnairePage;