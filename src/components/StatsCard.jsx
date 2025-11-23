import React from 'react';

const StatsCard = ({ icon: Icon, title, value, color, darkMode }) => (
  <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
    <div className={`absolute inset-0 bg-gradient-to-br ${color} ${darkMode ? 'opacity-80' : 'opacity-90'}`}></div>
    <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mt-16"></div>
    <div className="relative p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-white bg-opacity-20 rounded-lg backdrop-blur-sm">
          <Icon className="w-7 h-7 text-black" />
        </div>
      </div>
      <p className="text-white text-sm font-medium mb-2 opacity-90">{title}</p>
      <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
    </div>
  </div>
);

export default StatsCard;