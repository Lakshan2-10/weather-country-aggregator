# 🌍 Weather & Country Info Aggregator

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![OpenWeatherMap](https://img.shields.io/badge/OpenWeatherMap-FF7E36?style=for-the-badge&logo=openweathermap&logoColor=white)](https://openweathermap.org/)
[![REST Countries](https://img.shields.io/badge/REST%20Countries-0A2463?style=for-the-badge)](https://restcountries.com/)

A comprehensive web application that provides real-time weather data and detailed country information in a single, user-friendly interface. Perfect for travelers, students, and professionals who need quick access to geographical and meteorological data.

## ✨ Features

### 🌤️ Real-time Weather Data
- Current temperature, humidity, wind speed, and pressure
- Weather conditions with icons (sunny, rainy, cloudy, etc.)
- Sunrise and sunset times
- "Feels like" temperature

### 🇺🇸 Comprehensive Country Information
- Country name, official name, and flag
- Capital city and population
- Region, subregion, and area
- Languages, currency, and timezones

### 🎯 User Experience
- **Intuitive Search**: Auto-suggestions as you type
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Quick Examples**: One-click search for popular countries
- **Real Data**: All information fetched from reliable APIs

## 📸 Screenshots

| Desktop View | Mobile View |
|--------------|-------------|
| ![Desktop](https://via.placeholder.com/400x250/667eea/ffffff?text=Desktop+View) | ![Mobile](https://via.placeholder.com/200x400/764ba2/ffffff?text=Mobile+View) |

## 🏗️ System Architecture

┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│ │ │ │ │ │
│ Frontend │────▶│ Backend │────▶│ External │
│ (Browser) │ │ (Node.js) │ │ APIs │
│ │◀────│ │◀────│ │
└─────────────────┘ └─────────────────┘ └─────────────────┘
│ │ │
│ │ │
▼ ▼ ▼
HTML/CSS/JS Express Server OpenWeatherMap API
User Interface API Integration REST Countries API


## 🛠️ Technologies Used

### **Frontend**
- HTML5, CSS3, JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts (Poppins)
- Responsive Design with CSS Grid/Flexbox

### **Backend**
- Node.js v18+
- Express.js Framework
- Axios for HTTP requests
- CORS middleware
- dotenv for environment variables

### **External APIs**
1. **OpenWeatherMap API** - Weather data
2. **REST Countries API** - Country information

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)
- OpenWeatherMap API key (free tier available)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/weather-country-aggregator.git
cd weather-country-aggregator

#Backend Setup
cd backend
npm install
cp .env.example .env
# Edit .env file and add your OpenWeatherMap API key

#Start Backend Server
npm start
# Server runs on http://localhost:5000

#Frontend Setup
cd frontend
# Open index.html in browser or use a local server
# Using Python:
python -m http.server 8000

Access the Application

Open browser and go to: http://localhost:8000

Or simply double-click frontend/index.html