import React from 'react';
import { Link } from 'react-router-dom';

interface CampaignProps {
  title: string;
  desc: string;
  img: string;
}

const getSlug = (title: string) => {
  if (title.toLowerCase().includes('phishing')) return 'phishing';
  if (title.toLowerCase().includes('mot de passe') || title.toLowerCase().includes('mots de passe')) return 'mots-de-passe';
  if (title.toLowerCase().includes('mobile')) return 'mobile';
  if (title.toLowerCase().includes('réseaux sociaux')) return 'reseaux-sociaux';
  return 'phishing';
};

const Campaign: React.FC<CampaignProps> = ({ title, desc, img }) => {
  const slug = getSlug(title);
  
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 bg-white rounded-lg shadow border p-6">
      <div className="flex-1">
        <h2 className="font-semibold text-lg text-[#1a2433] mb-1">{title}</h2>
        <p className="text-[#64748b] text-sm mb-4">{desc}</p>
        <Link 
          to={`/employe/campaigns/${slug}`}
          className="px-4 py-2 rounded-lg bg-[#eaf1fa] text-[#1a2433] font-semibold border border-[#dbeafe] hover:bg-[#dbeafe] inline-block transition-colors"
        >
          Accéder à la Campagne
        </Link>
      </div>
      <div className="flex-shrink-0 flex items-center justify-center">
        <img src={img} alt="visuel campagne" className="w-48 h-32 object-contain rounded-lg" />
      </div>
    </div>
  );
};

export default Campaign;
