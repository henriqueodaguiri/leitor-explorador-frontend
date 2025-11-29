import React from 'react';
import './RatingScale.css'; // Vamos criar este arquivo de CSS a seguir

const RatingScale = ({ name, value, onChange }) => {
  const scaleOptions = [
    { num: 1, text: 'Nunca' },
    { num: 2, text: 'Raramente' },
    { num: 3, text: 'Às vezes' },
    { num: 4, text: 'Frequentemente' },
    { num: 5, text: 'Sempre' },
  ];

  return (
    <div className="rating-scale">
      {scaleOptions.map((option) => (
        <label key={option.num} className="rating-option">
          <input
            type="radio"
            name={name} // Importante para agrupar os rádios por questão
            value={option.num}
            checked={value === option.num}
            onChange={onChange}
            className="rating-radio-input"
          />
          <span className="rating-button">{option.num}</span> {/* O número que o usuário clica */}
          {/* O texto "Nunca", "Raramente", etc. pode ser exibido ao lado ou em um tooltip se quiser */}
        </label>
      ))}
    </div>
  );
};

export default RatingScale;