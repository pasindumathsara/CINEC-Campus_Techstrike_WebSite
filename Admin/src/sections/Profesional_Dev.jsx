import React, { useState } from 'react';

const topics = ['Web Development', 'IoT'];

const topicContent = {
  'Web Development': {
    stats: [
      { label: 'Active Projects', value: 5, icon: '🌐' },
      { label: 'Total Members', value: 12, icon: '👨‍💻' },
      { label: 'Workshops', value: 8, icon: '🎓' },
      { label: 'Tech Stack',  icon: '🛠️' },
    ],
    highlights: [
      'Hosted a React.js workshop for 120+ students.',
      'Built the Techstrike club website with member portal.',
      'Integrated real-time updates using Firebase and WebSockets.'
    ],
  },
  'IoT': {
    stats: [
      { label: 'Ongoing Projects', value: 3, icon: '🔬' },
      { label: 'Total Members', value: 9, icon: '🤖' },
      { label: 'Workshops', value: 6, icon: '📟' },
      { label: 'Tech Stack', value: 'Temp, Motion, Humidity', icon: '📡' },
    ],
    highlights: [
      'Developed Smart Irrigation system for university farm.',
      'Built IoT-based attendance tracker with RFID.',
      'Conducted national-level IoT Ideathon in 2024.'
    ],
  }
};

const ProfessionalDevelopmentAdmin = ({ goBack }) => {
  const [activeTab, setActiveTab] = useState(topics[0]);
  const content = topicContent[activeTab];

  return (
    <div className="min-h-screen bg-white text-gray-900 p-8">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <button onClick={goBack} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition text-sm">
          ← Back
        </button>
        <h1 className="text-3xl font-bold text-center flex-1 text-blue-500">Professional Development</h1>
        <div style={{ width: '75px' }}></div>
      </div>

      {/* Topic Tabs */}
      <div className="flex gap-4 mb-6 justify-center flex-wrap">
        {topics.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-full border border-blue-400 transition ${
              activeTab === tab ? 'bg-blue-500 text-white' : 'hover:bg-green-100 text-green-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-up">
        {content.stats.map((item, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-br from-green-100 to-blue-200 text-blue-900 rounded-xl p-6 shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            <div className="text-4xl mb-3">{item.icon}</div>
            <h3 className="text-lg font-semibold">{item.label}</h3>
            <p className="text-xl font-bold mt-1">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Highlights */}
      <div className="mt-10 bg-white rounded-lg shadow p-6 border border-green-200 animate-fade-in">
        <h3 className="text-lg font-semibold mb-4 text-blue-500">Highlights</h3>
        <ul className="list-disc ml-6 space-y-2 text-gray-700">
          {content.highlights.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProfessionalDevelopmentAdmin;
