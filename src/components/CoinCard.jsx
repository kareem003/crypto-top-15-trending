import React from 'react';
import { BarChart3, Flame, ArrowUp, ArrowDown } from 'lucide-react';
import { formatCurrency, formatNumber, formatPercentage } from '../utils/formatters';

const CoinCard = ({ coin, rank, darkMode }) => {
  const priceChange = coin.price_change_percentage_24h || 0;
  const isPositive = priceChange >= 0;

  return (
    <div className="relative group">
      <div className={`absolute inset-0 bg-gradient-to-br ${isPositive ? 'from-green-400 to-emerald-600' : 'from-red-400 to-pink-600'} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
      
      <div className={`relative rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border ${
        darkMode 
          ? 'bg-gray-800 border-gray-700' 
          : 'bg-white border-gray-100'
      }`}>
        <div className={`absolute top-0 right-0 w-40 h-40 rounded-full -mr-20 -mt-20 opacity-50 ${
          darkMode 
            ? 'bg-gradient-to-br from-gray-700 to-gray-600' 
            : 'bg-gradient-to-br from-blue-50 to-purple-50'
        }`}></div>
        
        <div className="relative p-5">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              {rank <= 3 && <Flame className="w-5 h-5 text-orange-500 animate-pulse" />}
              <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                rank === 1 ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' :
                rank === 2 ? 'bg-gradient-to-r from-gray-300 to-gray-400 text-gray-800' :
                rank === 3 ? 'bg-gradient-to-r from-orange-300 to-orange-500 text-white' :
                darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-700'
              }`}>
                #{rank}
              </span>
            </div>
            <div className={`flex items-center gap-1 px-3 py-1 rounded-full font-bold text-sm ${
              isPositive 
                ? darkMode ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-700'
                : darkMode ? 'bg-red-900 text-red-300' : 'bg-red-100 text-red-700'
            }`}>
              {isPositive ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
              {formatPercentage(priceChange)}
            </div>
          </div>

          <div className="flex items-center mb-4">
            <div className="relative">
              <img 
                src={coin.image} 
                alt={coin.name}
                className={`w-16 h-16 rounded-full border-4 shadow-lg ${
                  darkMode ? 'border-gray-700' : 'border-white'
                }`}
              />
            </div>
            <div className="ml-4 flex-1 min-w-0">
              <h5 className={`text-xl font-bold truncate mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{coin.name}</h5>
              <p className={`font-semibold uppercase text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{coin.symbol}</p>
            </div>
          </div>

          <div className="space-y-3 mb-4">
            <div className={`rounded-lg p-3 ${
              darkMode 
                ? 'bg-gradient-to-r from-gray-700 to-gray-600' 
                : 'bg-gradient-to-r from-blue-50 to-purple-50'
            }`}>
              <div className="flex justify-between items-center">
                <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Price</span>
                <span className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{formatCurrency(coin.current_price)}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className={`rounded-lg p-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <p className={`text-xs mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Market Cap</p>
                <p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{formatNumber(coin.market_cap)}</p>
              </div>
              <div className={`rounded-lg p-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <p className={`text-xs mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Volume 24h</p>
                <p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{formatNumber(coin.total_volume)}</p>
              </div>
            </div>
          </div>

          <div className={`flex items-center justify-between pt-3 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
            <span className={`text-xs flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              <BarChart3 className="w-3 h-3" />
              MCap Rank #{coin.market_cap_rank}
            </span>
            <div className={`w-2 h-2 rounded-full animate-pulse ${isPositive ? 'bg-green-500' : 'bg-red-500'}`}></div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CoinCard;