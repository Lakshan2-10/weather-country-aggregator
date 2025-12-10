require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// API Keys from environment variables
const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

// Route to get combined country and weather data
app.get('/api/country-info/:countryName', async (req, res) => {
  try {
    const countryName = req.params.countryName;
    
    if (!countryName) {
      return res.status(400).json({ error: 'Country name is required' });
    }

    // Fetch country data from REST Countries API
    const countryResponse = await axios.get(
      `https://restcountries.com/v3.1/name/${countryName}?fullText=true`
    );

    if (!countryResponse.data || countryResponse.data.length === 0) {
      return res.status(404).json({ error: 'Country not found' });
    }

    const countryData = countryResponse.data[0];
    const capital = countryData.capital ? countryData.capital[0] : 'N/A';
    
    // Fetch weather data from OpenWeatherMap
    const weatherResponse = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${capital}&units=metric&appid=${WEATHER_API_KEY}`
    );

    // Format the response
    const formattedData = {
      country: {
        name: countryData.name.common,
        officialName: countryData.name.official,
        capital: capital,
        population: countryData.population.toLocaleString(),
        region: countryData.region,
        subregion: countryData.subregion,
        area: countryData.area ? `${countryData.area.toLocaleString()} km²` : 'N/A',
        languages: countryData.languages ? Object.values(countryData.languages).join(', ') : 'N/A',
        currency: countryData.currencies ? Object.values(countryData.currencies)[0].name : 'N/A',
        timezones: countryData.timezones.join(', '),
        flag: countryData.flags.png,
        coatOfArms: countryData.coatOfArms?.png
      },
      weather: {
        location: capital,
        temperature: Math.round(weatherResponse.data.main.temp),
        feels_like: Math.round(weatherResponse.data.main.feels_like),
        humidity: weatherResponse.data.main.humidity,
        pressure: weatherResponse.data.main.pressure,
        wind_speed: weatherResponse.data.wind.speed,
        wind_deg: weatherResponse.data.wind.deg,
        description: weatherResponse.data.weather[0].description,
        main: weatherResponse.data.weather[0].main,
        icon: `https://openweathermap.org/img/wn/${weatherResponse.data.weather[0].icon}@2x.png`,
        sunrise: new Date(weatherResponse.data.sys.sunrise * 1000).toLocaleTimeString(),
        sunset: new Date(weatherResponse.data.sys.sunset * 1000).toLocaleTimeString()
      },
      timestamp: new Date().toISOString()
    };

    res.json(formattedData);

  } catch (error) {
    console.error('Error:', error.message);
    
    if (error.response?.status === 404) {
      return res.status(404).json({ error: 'Country or weather data not found' });
    }
    
    res.status(500).json({ 
      error: 'Failed to fetch data',
      details: error.message 
    });
  }
});

// Search suggestions endpoint
app.get('/api/search-suggestions/:query', async (req, res) => {
  try {
    const query = req.params.query;
    
    if (!query || query.length < 2) {
      return res.json([]);
    }

    const response = await axios.get(
      `https://restcountries.com/v3.1/name/${query}`
    );

    const suggestions = response.data
      .slice(0, 10) // Limit to 10 suggestions
      .map(country => ({
        name: country.name.common,
        flag: country.flags.png
      }));

    res.json(suggestions);

  } catch (error) {
    // Return empty array if no matches
    res.json([]);
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API Endpoint: http://localhost:${PORT}/api/country-info/{countryName}`);
});