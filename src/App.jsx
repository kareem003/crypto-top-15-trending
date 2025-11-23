import React, { useState, useEffect } from 'react';
import { Flame, DollarSign, BarChart3, Sparkles, Sun, Moon } from 'lucide-react';
import CoinGeckoService from './services/coinGeckoService';
import { CONFIG } from './config/constants';
import { formatNumber, formatPercentage } from './utils/formatters';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import StatsCard from './components/StatsCard';
import CoinCard from './components/CoinCard';
import Header from './components/Header';

export default function TrendingCryptoDashboard() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Load dark mode preference from localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true') {
      setDarkMode(true);
    }
  }, []);

  // Save dark mode preference
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode.toString());
  };

  const loadTrendingCoins = async () => {
    try {
      setError(null);
      const trendingData = await CoinGeckoService.fetchTrendingCoins();
      const coinIds = trendingData.map(item => item.item.id);
      const detailedData = await CoinGeckoService.fetchCoinDetails(coinIds);
      setCoins(detailedData);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err.message || 'Failed to load trending coins');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadTrendingCoins();
  };

  useEffect(() => {
    loadTrendingCoins();
    const interval = setInterval(loadTrendingCoins, CONFIG.REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  const totalMarketCap = coins.reduce((sum, coin) => sum + (coin.market_cap || 0), 0);
  const avgPriceChange = coins.length > 0 
    ? coins.reduce((sum, coin) => sum + (coin.price_change_percentage_24h || 0), 0) / coins.length
    : 0;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50'
    }`}>
      <Header 
        onRefresh={handleRefresh}
        lastUpdated={lastUpdated}
        isRefreshing={isRefreshing}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <div className="container mx-auto px-4 py-8">
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatsCard
              icon={Flame}
              title="Trending Coins"
              value={coins.length}
              color="from-orange-500 to-red-600"
              darkMode={darkMode}
            />
            <StatsCard
              icon={DollarSign}
              title="Total Market Cap"
              value={formatNumber(totalMarketCap)}
              color="from-emerald-500 to-teal-600"
              darkMode={darkMode}
            />
            <StatsCard
              icon={BarChart3}
              title="Average 24h Change"
              value={formatPercentage(avgPriceChange)}
              color={avgPriceChange >= 0 ? 'from-green-500 to-emerald-600' : 'from-red-500 to-pink-600'}
              darkMode={darkMode}
            />
          </div>
        )}

        {loading && <LoadingSpinner darkMode={darkMode} />}
        {error && <ErrorMessage message={error} onRetry={handleRefresh} darkMode={darkMode} />}

        {!loading && !error && (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className={`h-1 flex-1 rounded-full ${
                darkMode 
                  ? 'bg-gradient-to-r from-transparent via-purple-400 to-transparent' 
                  : 'bg-gradient-to-r from-transparent via-purple-500 to-transparent'
              }`}></div>
              <h2 className={`text-2xl font-bold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                <Sparkles className={`w-6 h-6 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                Top Trending
              </h2>
              <div className={`h-1 flex-1 rounded-full ${
                darkMode 
                  ? 'bg-gradient-to-r from-transparent via-purple-400 to-transparent' 
                  : 'bg-gradient-to-r from-transparent via-purple-500 to-transparent'
              }`}></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {coins.map((coin, index) => (
                <CoinCard key={coin.id} coin={coin} rank={index + 1} darkMode={darkMode} />
              ))}
            </div>
          </>
        )}

        <footer className={`text-center mt-12 py-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Powered by{' '}
            <a 
              href="https://www.coingecko.com/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`font-semibold transition-colors ${
                darkMode 
                  ? 'text-purple-400 hover:text-purple-300' 
                  : 'text-purple-600 hover:text-purple-700'
              }`}
            >
              CoinGecko API
            </a>
            {' '}• Real-time cryptocurrency market data
          </p>
        </footer>
      </div>
    </div>
  );
}