import React from 'react';
import { TrendingUp, RefreshCw, Sparkles, Clock, Moon, Sun } from 'lucide-react';

const Header = ({ onRefresh, lastUpdated, isRefreshing, darkMode, toggleDarkMode }) => (
  <div className={`relative overflow-hidden shadow-2xl ${
    darkMode 
      ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
      : 'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600'
  }`}>
    <div className="absolute inset-0 bg-black opacity-10"></div>
    <div className="absolute top-0 left-0 w-96 h-96 bg-white opacity-5 rounded-full -ml-48 -mt-48"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -mr-48 -mb-48"></div>
    
    <div className="container mx-auto px-4 relative py-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-white bg-opacity-20 rounded-2xl backdrop-blur-sm">
            <TrendingUp className="w-12 h-12 text-black" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-white mb-2 tracking-tight">
              Trending Crypto
            </h1>
            <div className="flex items-center gap-3 text-black text-sm flex-wrap">
              <span className="flex items-center gap-2 bg-white bg-opacity-20 px-3 py-1 rounded-full backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
                Live Market Data
              </span>
              {lastUpdated && (
                <span className="flex items-center gap-2 bg-white bg-opacity-20 px-3 py-1 rounded-full backdrop-blur-sm">
                  <Clock className="w-4 h-4" />
                  {lastUpdated}
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleDarkMode}
            className="p-3 bg-white bg-opacity-20 text-black rounded-xl backdrop-blur-sm hover:bg-opacity-30 transition-all duration-200 transform hover:scale-105"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
          </button>
          
          <button 
            onClick={onRefresh}
            disabled={isRefreshing}
            className="px-6 py-3 bg-white text-purple-600 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh Data
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default Header;