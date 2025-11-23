import { CONFIG } from '../config/constants';

class CoinGeckoService {
  static async fetchTrendingCoins() {
    try {
      const response = await fetch(`${CONFIG.API_BASE_URL}/search/trending`);
      if (!response.ok) throw new Error('Failed to fetch trending coins');
      const data = await response.json();
      return data.coins || [];
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  static async fetchCoinDetails(coinIds) {
    try {
      const ids = coinIds.join(',');
      const response = await fetch(
        `${CONFIG.API_BASE_URL}/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&sparkline=false`
      );
      if (!response.ok) throw new Error('Failed to fetch coin details');
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
}

export default CoinGeckoService;