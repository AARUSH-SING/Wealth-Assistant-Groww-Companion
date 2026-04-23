# Groww Companion

**AI-Powered Investing Companion for Smart, Confident Decisions**

Groww Companion is a premium AI investing assistant designed specifically for Indian retail investors. Built with cutting-edge technology, it helps you track your portfolio, get personalized investment advice, analyze market sentiment, and maintain disciplined investing habits through intelligent guardrails.

## ✨ Features

### 📊 **Portfolio Management**
- **Real-time Tracking**: Monitor your investment portfolio with live P&L updates
- **Asset Allocation**: Visualize your portfolio composition with interactive charts
- **Sector Exposure**: Understand your risk distribution across different sectors
- **Concentration Warnings**: Get alerts for over-concentration in specific stocks or sectors

### 🤖 **AI Chat Assistant**
- **Personalized Advice**: Ask questions about your investments in natural language
- **Market Insights**: Get AI-powered analysis of market trends and opportunities
- **Investment Suggestions**: Receive tailored recommendations based on your risk profile
- **Educational Content**: Learn investing concepts through interactive conversations

### 📈 **Market Mood Analysis**
- **Sentiment Tracking**: Monitor market sentiment with technical indicators
- **News Integration**: Stay updated with relevant market news and analysis
- **Trend Analysis**: Understand bullish/bearish market phases
- **Risk Assessment**: Get insights on market volatility and timing

### ⚖️ **Smart Rebalancing**
- **Target Allocation**: Set and maintain your ideal asset allocation
- **Automated Suggestions**: Receive buy/sell recommendations to rebalance
- **Cost Analysis**: Understand the impact of rebalancing on your portfolio
- **Tax Considerations**: Factor in tax implications for better decisions

### 🛡️ **Investment Guardrails**
- **Risk Monitoring**: Track risky behaviors like overtrading or loss-chasing
- **Behavioral Insights**: Get warnings about emotional decision-making
- **Discipline Enforcement**: Maintain long-term investing discipline
- **Educational Alerts**: Learn why certain patterns are harmful

### 🎨 **Modern UX**
- **Dark Mode**: Comfortable viewing in all lighting conditions
- **Mobile-First**: Optimized for mobile devices with responsive design
- **Intuitive Navigation**: Easy-to-use bottom navigation and quick actions
- **Smooth Animations**: Enhanced user experience with Framer Motion

## 🛠️ Tech Stack

### **Frontend**
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **Framer Motion** - Smooth animations and transitions
- **Recharts** - Interactive data visualizations

### **State Management**
- **Zustand** - Lightweight state management
- **TanStack Query** - Powerful data fetching and caching

### **Backend & AI**
- **Supabase** - Backend-as-a-Service with real-time features
- **Supabase Edge Functions** - Serverless functions with Deno
- **Google Gemini 3 Flash** - AI model via Lovable AI Gateway

### **Development Tools**
- **ESLint** - Code linting and formatting
- **Vitest** - Fast unit testing
- **TypeScript** - Type checking
- **PostCSS** - CSS processing

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **bun** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wealthwise-assistant-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Environment Setup**
   Create a `.env.local` file with your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   bun run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:8080`

### Build for Production

```bash
npm run build
npm run preview
```

## 📱 Usage

### First Time Setup
1. **Profile Creation**: Set up your investment profile and risk tolerance
2. **Portfolio Import**: Connect your brokerage accounts or manually add holdings
3. **Target Allocation**: Define your ideal asset allocation percentages

### Daily Usage
- **Dashboard**: View your portfolio overview and key metrics
- **Chat**: Ask questions like "Should I invest in tech stocks?" or "What's my portfolio risk?"
- **Market Mood**: Check current market sentiment before making decisions
- **Rebalance**: Review and execute rebalancing recommendations

### Advanced Features
- **Guardrails**: Monitor your investing behavior patterns
- **Settings**: Customize notifications, risk preferences, and themes
- **Analytics**: Deep dive into portfolio performance and sector analysis

## 🏗️ Project Structure

```
wealthwise-assistant-main/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── ui/            # shadcn/ui components
│   │   └── ...            # Custom components
│   ├── pages/             # Page components
│   ├── store/             # Zustand state stores
│   ├── lib/               # Utilities and constants
│   ├── hooks/             # Custom React hooks
│   └── integrations/      # External service integrations
├── supabase/
│   └── functions/         # Edge functions
├── test/                  # Test files
└── *.config.*            # Configuration files
```

## 🤝 Contributing

For contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Run tests and linting**
   ```bash
   npm run test
   npm run lint
   ```
5. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
6. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**


**Built with ❤️ for Investors by Aarush Singh**
MailId: singh29aarush@gmail.com 

*Empowering the next generation of investors with AI-driven insights and disciplined investing habits.*
