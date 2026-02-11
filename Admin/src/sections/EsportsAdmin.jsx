import React, { useState } from 'react';
import AddAchievement from './AddAchievement';

const tabs = ['Overview', 'Members', 'Tournaments', 'Media', 'Events'];

const EsportsAdmin = ({ goBack }) => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [showAddAchievement, setShowAddAchievement] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-blue-700 animate-fade-in-down">
              E-Sports Dashboard Overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  label: 'Total Members',
                  value: 32,
                  icon: '🧑‍🤝‍🧑',
                },
                {
                  label: 'Upcoming Tournaments',
                  value: 2,
                  icon: '🎯',
                },
                {
                  label: 'Board Members',
                  value: 6,
                  icon: '👥',
                },
                {
                  label: 'Achievements',
                  value: 'Inter-Uni Showdown 2025',
                  icon: '🏆',
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    if (item.label === 'Achievements') {
                      setShowAddAchievement(true);
                    } else {
                      setActiveTab(item.label); // optional behavior for other cards
                    }
                  }}
                  className="cursor-pointer hover:scale-105 bg-gradient-to-br from-blue-100 to-blue-200 text-blue-500 rounded-xl p-6 shadow-md transition-all duration-300 animate-slide-in-up"
                >
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="text-lg font-semibold">{item.label}</h3>
                  <p className="text-xl font-bold mt-1">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-white rounded-lg shadow p-6 border border-blue-200 animate-fade-in">
              <h3 className="text-lg font-semibold mb-4 text-blue-700">Highlights</h3>
              <ul className="list-disc ml-6 space-y-2 text-gray-700">
                <li>Expanded game pool including Valorant, CS:GO, Dota 2, and League of Legends.</li>
                <li>New Discord bot for team management and announcements.</li>
                <li>Collaboration with 3 other university clubs for regional tournaments.</li>
              </ul>
            </div>
          </div>
        );

      case 'Members':
        return (
          <div>
            <h2 className="text-xl font-semibold mb-4">E-Sports Members</h2>
            <table className="w-full text-left border-collapse border border-blue-200">
              <thead>
                <tr className="bg-blue-100 text-blue-900">
                  <th className="border p-2">Name</th>
                  <th className="border p-2">Role</th>
                  <th className="border p-2">Games</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2">Alex Perera</td>
                  <td className="border p-2">Team Captain</td>
                  <td className="border p-2">Valorant, CS:GO</td>
                </tr>
                <tr>
                  <td className="border p-2">Nimasha Dias</td>
                  <td className="border p-2">Support</td>
                  <td className="border p-2">DOTA 2</td>
                </tr>
              </tbody>
            </table>
          </div>
        );

      case 'Tournaments':
        return (
          <div>
            <h2 className="text-xl font-semibold mb-4">Upcoming Tournaments</h2>
            <ul className="list-disc ml-5 text-gray-700 space-y-2">
              <li>
                Tech Clash 2025 – <span className="text-blue-500">Oct 10</span>
              </li>
              <li>
                Battle Arena – <span className="text-blue-500">Nov 15</span>
              </li>
            </ul>
            <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition">
              Add Tournament
            </button>
          </div>
        );

      case 'Media':
        return (
          <div>
            <h2 className="text-xl font-semibold mb-4">Media Uploads</h2>
            <input type="file" className="mb-4 text-gray-700" />
            <div className="grid grid-cols-2 gap-4">
              <img src="https://via.placeholder.com/200" alt="match1" className="rounded-md" />
              <img src="https://via.placeholder.com/200" alt="match2" className="rounded-md" />
            </div>
          </div>
        );

      case 'Events':
        return (
          <div>
            <h2 className="text-xl font-semibold mb-4">Past Events</h2>
            <ul className="list-disc ml-5 text-gray-700 space-y-2">
              <li>Coders Cup 2023 – 1st Place 🏆</li>
              <li>Tech Game Jam 2024 – Semi Finalist</li>
              <li>Friendly LAN Party – Feb 2025</li>
            </ul>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 p-8">
      {/* Top bar */}
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => {
            if (showAddAchievement) {
              setShowAddAchievement(false);
            } else {
              goBack && goBack();
            }
          }}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition text-sm"
        >
          ← Back
        </button>
        <h1 className="text-3xl font-bold text-center flex-1 text-blue-500">E-Sports Admin Panel</h1>
        <div style={{ width: '75px' }}></div> {/* Empty spacer for alignment */}
      </div>

      {!showAddAchievement ? (
        <>
          {/* Tabs */}
          <div className="flex gap-4 mb-6 justify-center flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full border border-blue-400 transition ${
                  activeTab === tab ? 'bg-blue-500 text-white' : 'hover:bg-blue-100 text-blue-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-blue-50 p-6 rounded-lg shadow-md">{renderContent()}</div>
        </>
      ) : (
        <AddAchievement goBack={() => setShowAddAchievement(false)} />
      )}
    </div>
  );
};

export default EsportsAdmin;
