import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const CampaignContent: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [answers, setAnswers] = useState(['', '', '', '']);
  const [correct, setCorrect] = useState<number | null>(null);
  const navigate = useNavigate();

  const handleAnswerChange = (idx: number, value: string) => {
    setAnswers(prev => prev.map((a, i) => (i === idx ? value : a)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique pour sauvegarder le contenu de la campagne
    console.log({
      question,
      answers,
      correctAnswer: correct
    });
    
    // Navigation vers la page CampaignNotifications
    navigate('/campaign-notifications');
  };

  return (
    <div className="min-h-screen bg-[#f7fafd] px-8 py-10">
      <div className="max-w-2xl mx-auto">
        <div className="mb-4">
          <a href="#" className="text-blue-600 hover:underline text-sm font-medium">Créer une sensibilisation</a>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-700 text-sm font-medium">Contenu</span>
        </div>
        <h1 className="text-3xl font-bold text-[#1a2433] mb-8">Créez votre sensibilisation</h1>
        <form className="space-y-8" onSubmit={handleSubmit}>
          <textarea
            className="w-full rounded-xl border-none bg-[#eaf1fa] px-4 py-6 text-[#2563eb] text-base font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={5}
            placeholder=""
          />
          <div>
            <label className="block text-lg font-semibold text-[#1a2433] mb-4">Ajouter des médias</label>
            <div className="flex gap-4">
              <button type="button" className="px-6 py-2 rounded-xl bg-[#eaf1fa] text-[#222A36] font-semibold text-base border-none hover:bg-[#e5eaf0] transition-colors duration-150">Intégrer une vidéo</button>
              <button type="button" className="px-6 py-2 rounded-xl bg-[#eaf1fa] text-[#222A36] font-semibold text-base border-none hover:bg-[#e5eaf0] transition-colors duration-150">Ajouter une image</button>
            </div>
          </div>
          <div>
            <label className="block text-lg font-semibold text-[#1a2433] mb-4">Ajouter un QCM</label>
            <input
              type="text"
              value={question}
              onChange={e => setQuestion(e.target.value)}
              placeholder="Question"
              className="w-full rounded-xl border-none bg-[#eaf1fa] px-4 py-3 text-[#2563eb] text-base font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            />
            {answers.map((ans, idx) => (
              <input
                key={idx}
                type="text"
                value={ans}
                onChange={e => handleAnswerChange(idx, e.target.value)}
                placeholder={`Réponse ${idx + 1}`}
                className="w-full rounded-xl border-none bg-[#eaf1fa] px-4 py-3 text-[#2563eb] text-base font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                style={{ marginBottom: idx === 3 ? 0 : '1rem' }}
              />
            ))}
            <div className="mt-6">
              <label className="block text-lg font-semibold text-[#1a2433] mb-4">Réponse correcte</label>
              <div className="flex gap-4 mb-8">
                {answers.map((_, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setCorrect(idx)}
                    className={`px-6 py-2 rounded-xl border border-[#dbeafe] font-medium text-base transition-colors duration-150 ${correct === idx ? 'bg-[#eaf1fa] border-blue-500 text-blue-700' : 'bg-white text-[#2563eb] hover:bg-[#f7fafd]'}`}
                  >
                    {`Réponse ${idx + 1}`}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-4 mt-8">
              <button
                type="button"
                className="px-6 py-2 rounded-xl bg-[#eaf1fa] text-[#2563eb] font-semibold text-base border-none hover:bg-[#e5eaf0] transition-colors duration-150"
              >
                Ajouter une question
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl bg-[#2563eb] text-white font-semibold text-base border-none hover:bg-blue-700 transition-colors duration-150"
              >
                Suivant
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CampaignContent;
