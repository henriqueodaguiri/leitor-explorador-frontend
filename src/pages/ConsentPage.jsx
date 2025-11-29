import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Para navegar após o consentimento
import './ConsentPage.css'; // Importa o CSS para esta página

function ConsentPage() {
  const [agreed, setAgreed] = useState(false); // Estado para controlar se o usuário concordou
  const navigate = useNavigate(); // Hook para navegação

  const handleCheckboxChange = (event) => {
    setAgreed(event.target.checked);
  };

  const handleProceed = () => {
    if (agreed) {
      // Se o usuário concordou, navega para a HomePage ou para o Questionário
      // Ajuste a rota de destino conforme a lógica do seu aplicativo
      navigate('/home'); // Exemplo: navega para a HomePage
      // navigate('/questionario'); // Ou direto para o questionário
    } else {
      alert('Você precisa aceitar o termo de consentimento para prosseguir.');
    }
  };

  return (
    <div className="consent-page-container">
      <div className="consent-card">
        <h1 className="consent-title">Termo de Consentimento</h1>

        <div className="consent-text-area">
          <p>
            Bem-vindo ao Questionário MAIT – Inventário de Consciência Metacognitiva do Professor.
            Este instrumento tem como objetivo investigar o quanto você, como professor(a),
            utiliza estratégias metacognitivas no planejamento, monitoramento e avaliação de sua prática pedagógica.
          </p>
          <p>
            Ao prosseguir, você concorda que suas respostas serão utilizadas anonimamente
            para fins de pesquisa educacional e desenvolvimento da ferramenta. Seus dados
            individuais serão tratados com confidencialidade e não serão divulgados.
            A participação neste questionário é voluntária, e você pode interrompê-la a qualquer momento,
            sem qualquer tipo de penalização.
          </p>
          <p>
            As informações coletadas são exclusivamente para fins de estudo e não terão
            qualquer impacto em sua avaliação profissional ou vínculo empregatício.
            Ao aceitar, você manifesta sua compreensão e concordância com os termos aqui expostos.
          </p>
          <p className="highlight-text">
            Sua colaboração é de grande valor para o avanço da pesquisa na área da educação!
          </p>
        </div>

        <div className="consent-checkbox-container">
          <input
            type="checkbox"
            id="acceptTerms"
            checked={agreed}
            onChange={handleCheckboxChange}
            className="consent-checkbox"
          />
          <label htmlFor="acceptTerms" className="consent-label">
            Eu li e aceito os <span className="terms-link">Termos e Condições</span>.
          </label>
        </div>

        <button
          className="consent-button"
          onClick={handleProceed}
          disabled={!agreed} // Botão desabilitado até que o usuário concorde
        >
          Aceitar e Prosseguir
        </button>
      </div>
    </div>
  );
}

export default ConsentPage;