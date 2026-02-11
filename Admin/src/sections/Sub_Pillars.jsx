import React, { useState } from 'react';
import PillarEditor from './PillarEditor';

const pillars = [
  {
    title: "E-Sports",
    description: "Compete and excel in various gaming tournaments.",
    icon: "🎮",
  },
  {
    title: "Professional Development (Web Development & IoT)",
    description: "Learn web development, IoT, and enhance your tech skills.",
    icon: "💻",
  },
  {
    title: "Graphic Design",
    description: "Unleash your creativity with modern design tools.",
    icon: "🎨",
  },
];

const Sub_Pillars = () => {
  const [selectedPillarName, setSelectedPillarName] = useState(null);

  if (selectedPillarName) {
    return <PillarEditor pillarName={selectedPillarName} goBack={() => setSelectedPillarName(null)} />;
  }

  return (
    <div className="min-h-screen bg-[#0f172a] p-10 text-white font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Sub Pillar Management
          </h1>
          <p className="text-[#94a3b8] text-lg">Manage pillar head details, messages, and core content.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="group relative bg-[#0b1220] p-8 rounded-[32px] border border-white/5 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/50 cursor-pointer overflow-hidden"
              onClick={() => setSelectedPillarName(pillar.title)}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div className="text-6xl mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                {pillar.icon}
              </div>

              <h2 className="text-2xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors">
                {pillar.title}
              </h2>

              <p className="text-[#94a3b8] text-sm leading-relaxed mb-8">
                {pillar.description}
              </p>

              <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                <span>Edit Pillar Details</span>
                <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">→</span>
              </div>

              {/* Decorative background element */}
              <div className="absolute -bottom-4 -right-4 text-9xl text-white/5 font-bold pointer-events-none transform rotate-12 group-hover:rotate-0 transition-transform duration-700">
                {pillar.icon}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sub_Pillars;
