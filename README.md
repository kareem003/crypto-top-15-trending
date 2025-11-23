#  Trending Crypto Dashboard

A beautiful, real-time cryptocurrency dashboard that displays trending coins using the CoinGecko API. Built with React, Vite, Tailwind CSS, and Bootstrap.

![Crypto Dashboard](https://img.shields.io/badge/React-18.2.0-blue) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.0-38B2AC) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-purple)

---

##  Features

-  **Real-time Data**: Live cryptocurrency market data from CoinGecko API
-  **Trending Coins**: Displays top 15 trending cryptocurrencies
-  **Detailed Metrics**: Current price, market cap, 24h volume, and price changes
-  **Modern UI**: Gradient backgrounds, glassmorphism effects, and smooth animations
-  **Medal System**: Gold, silver, bronze badges for top 3 coins
-  **Auto-refresh**: Data updates automatically every 60 seconds
-  **Responsive Design**: Works perfectly on desktop, tablet, and mobile
-  **Interactive Cards**: Hover effects and visual feedback
-  **Manual Refresh**: Update data on demand with the refresh button
-  **Dark Mode Toggle**:The UI is equipped with a beautiful dark mode toggle


---

##  Tech Stack

- **Frontend Framework**: React 18.2
- **Build Tool**: Vite 4.3
- **Styling**: Tailwind CSS + Bootstrap 5
- **Icons**: Lucide React (with SVG fallbacks)
- **API**: CoinGecko API v3
- **Language**: JavaScript (ES6+)

---

##  Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/crypto-dashboard.git
   cd crypto-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173
   ```



##  Usage

### Viewing Trending Coins
- The dashboard automatically loads the top 15 trending cryptocurrencies on startup
- Each coin card displays:
  - Coin logo and name
  - Current price in USD
  - 24-hour price change percentage
  - Market capitalization
  - 24-hour trading volume
  - Market cap rank

### Refreshing Data
- **Automatic**: Data refreshes every 60 seconds
- **Manual**: Click the "Refresh Data" button in the header


##  Configuration

### API Configuration

The app uses CoinGecko's public API (no API key required). You can modify the configuration in `src/App.jsx`:

```javascript
const CONFIG = {
  API_BASE_URL: 'https://api.coingecko.com/api/v3',
  REFRESH_INTERVAL: 60000  // Change refresh interval (milliseconds)
};

##  Build for Production

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Preview the production build**
   ```bash
   npm run preview
   ```


## API Endpoints Used

### 1. Trending Coins
```
GET https://api.coingecko.com/api/v3/search/trending
```
Returns the top trending coins on CoinGecko.

### 2. Coin Market Data
```
GET https://api.coingecko.com/api/v3/coins/markets
Parameters:
  - vs_currency: usd
  - ids: comma-separated coin IDs
  - order: market_cap_desc
  - sparkline: false
```
Returns detailed market data for specific coins.


##  Troubleshooting

### Blank Page
- Check browser console for errors (F12)
- Verify `index.html` is in the project root
- Ensure `src/main.jsx` exists

### Icons Not Showing
- The app includes fallback SVG icons
- No additional configuration needed

### API Errors
- CoinGecko has rate limits (check console)
- Wait a few minutes and try again
- Check your internet connection

### Port Already in Use
```bash
# Kill process on port 5173
lsof -i :5173  # Mac/Linux
netstat -ano | findstr :5173  # Windows
```

---

##  Scripts

```json
{
  "dev": "vite --host",           // Start development server
  "build": "vite build",          // Build for production
  "preview": "vite preview --host" // Preview production build
}
```

## 🙏 Acknowledgments

- [CoinGecko](https://www.coingecko.com/) for providing the cryptocurrency data API
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS framework
- [Bootstrap](https://getbootstrap.com/) for responsive grid system
- [Lucide React](https://lucide.dev/) for beautiful icons
- [Vite](https://vitejs.dev/) for lightning-fast build tool

---

## 📧 Contact

For questions or feedback, please reach out:

- **GitHub**: [@yourusername](https://github.com/yourusername)
- **Email**: your.email@example.com

---

## 🔮 Future Enhancements

- [ ] Add search functionality for specific coins
- [ ] Implement price charts (line/candlestick)
- [ ] Add favorite coins feature with local storage
- [ ] Multi-currency support (EUR, GBP, etc.)
- [ ] Price alerts and notifications
- [ ] Portfolio tracker
- [ ] Historical data comparison
- [ ] Social sentiment analysis

---

If you found this project helpful, please give it a ⭐!

