import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const themes = [
  'Phishing',
  'Password',
  'Malware',
  'Data Protection',
  'Social Engineering',
];

export const Campaigns: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f7fafd] px-8 py-10">
      <div className="max-w-2xl mx-auto">
        <div className="mb-4">
          <a href="#" className="text-blue-600 hover:underline text-sm font-medium">Campaigns</a>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-700 text-sm font-medium">New Campaign</span>
        </div>
        <h1 className="text-3xl font-bold text-[#1a2433] mb-8">Campaign details</h1>

        <form className="space-y-8" onSubmit={e => {
          e.preventDefault();
          navigate('/campaign-content');
        }}>
          <div>
            <label className="block text-lg font-semibold text-[#1a2433] mb-2">Campaign title</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter  campaign title"
              className="w-full rounded-xl border-none bg-[#eaf1fa] px-4 py-3 text-[#2563eb] text-base font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-lg font-semibold text-[#1a2433] mb-2">Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder=""
              className="w-full rounded-xl border-none bg-[#eaf1fa] px-4 py-3 text-[#2563eb] text-base font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
            />
          </div>
          <div>
            <label className="block text-lg font-semibold text-[#1a2433] mb-4">Theme</label>
            <div className="flex flex-wrap gap-4">
              {themes.map(theme => (
                <button
                  type="button"
                  key={theme}
                  onClick={() => setSelectedTheme(theme)}
                  className={`px-6 py-2 rounded-xl border border-[#dbeafe] bg-white text-[#2563eb] font-medium text-base transition-colors duration-150 ${selectedTheme === theme ? 'bg-[#eaf1fa] border-blue-500' : 'hover:bg-[#f7fafd]'} focus:outline-none`}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-4 mt-12">
            <button
              type="button"
              className="px-6 py-2 rounded-xl bg-[#eaf1fa] text-[#2563eb] font-semibold text-base border-none hover:bg-[#e5eaf0] transition-colors duration-150"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-[#2563eb] text-white font-semibold text-base border-none hover:bg-blue-700 transition-colors duration-150"
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
