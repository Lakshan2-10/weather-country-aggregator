class CountryWeatherApp {
    constructor() {
        this.BACKEND_URL = 'http://localhost:5000';
        this.countryInput = document.getElementById('countryInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.suggestionsContainer = document.getElementById('suggestions');
        this.loadingElement = document.getElementById('loading');
        this.errorElement = document.getElementById('error');
        this.resultsElement = document.getElementById('results');
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkBackendConnection();
    }

    async checkBackendConnection() {
        try {
            const response = await fetch(`${this.BACKEND_URL}/health`);
            if (response.ok) {
                console.log('Backend connected successfully');
            }
        } catch (error) {
            console.warn('Backend not reachable. Make sure it\'s running on port 5000');
        }
    }

    setupEventListeners() {
        // Search button click
        this.searchBtn.addEventListener('click', () => this.searchCountry());
        
        // Enter key press
        this.countryInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchCountry();
            }
        });

        // Input for suggestions
        this.countryInput.addEventListener('input', (e) => {
            this.showSuggestions(e.target.value);
        });

        // Example buttons
        document.querySelectorAll('.example-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const country = e.target.dataset.country;
                this.countryInput.value = country;
                this.searchCountry();
            });
        });

        // Click outside to close suggestions
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container')) {
                this.suggestionsContainer.style.display = 'none';
            }
        });
    }

    async showSuggestions(query) {
        if (query.length < 2) {
            this.suggestionsContainer.style.display = 'none';
            return;
        }

        try {
            const response = await fetch(
                `${this.BACKEND_URL}/api/search-suggestions/${encodeURIComponent(query)}`
            );
            const suggestions = await response.json();

            if (suggestions.length > 0) {
                this.suggestionsContainer.innerHTML = suggestions
                    .map(country => `
                        <div class="suggestion-item" data-country="${country.name}">
                            <img src="${country.flag}" alt="${country.name} flag">
                            <span>${country.name}</span>
                        </div>
                    `).join('');

                // Add click listeners to suggestions
                this.suggestionsContainer.querySelectorAll('.suggestion-item').forEach(item => {
                    item.addEventListener('click', (e) => {
                        const countryName = e.currentTarget.dataset.country;
                        this.countryInput.value = countryName;
                        this.suggestionsContainer.style.display = 'none';
                        this.searchCountry();
                    });
                });

                this.suggestionsContainer.style.display = 'block';
            } else {
                this.suggestionsContainer.style.display = 'none';
            }
        } catch (error) {
            console.error('Error fetching suggestions:', error);
        }
    }

    async searchCountry() {
        const countryName = this.countryInput.value.trim();
        
        if (!countryName) {
            this.showError('Please enter a country name');
            return;
        }

        // Hide previous results and error
        this.errorElement.style.display = 'none';
        this.resultsElement.style.display = 'none';
        this.loadingElement.style.display = 'block';

        try {
            const response = await fetch(
                `${this.BACKEND_URL}/api/country-info/${encodeURIComponent(countryName)}`
            );

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to fetch data');
            }

            const data = await response.json();
            this.displayData(data);

        } catch (error) {
            this.showError(error.message || 'An error occurred. Please try again.');
        } finally {
            this.loadingElement.style.display = 'none';
        }
    }

    displayData(data) {
        // Country data
        document.getElementById('countryName').textContent = data.country.name;
        document.getElementById('countryOfficialName').textContent = data.country.officialName;
        document.getElementById('countryFlag').src = data.country.flag;
        document.getElementById('capital').textContent = data.country.capital;
        document.getElementById('population').textContent = data.country.population;
        document.getElementById('region').textContent = data.country.region;
        document.getElementById('languages').textContent = data.country.languages;
        document.getElementById('currency').textContent = data.country.currency;
        document.getElementById('area').textContent = data.country.area;
        document.getElementById('timezones').textContent = data.country.timezones;

        // Weather data
        document.getElementById('weatherLocation').textContent = data.weather.location;
        document.getElementById('weatherDescription').textContent = data.weather.description;
        document.getElementById('weatherIcon').src = data.weather.icon;
        document.getElementById('temperature').textContent = `${data.weather.temperature}°C`;
        document.getElementById('feelsLike').textContent = `${data.weather.feels_like}°C`;
        document.getElementById('humidity').textContent = `${data.weather.humidity}%`;
        document.getElementById('windSpeed').textContent = `${data.weather.wind_speed} m/s`;
        document.getElementById('pressure').textContent = `${data.weather.pressure} hPa`;
        document.getElementById('sunrise').textContent = data.weather.sunrise;
        document.getElementById('sunset').textContent = data.weather.sunset;

        // Timestamp
        const timestamp = new Date(data.timestamp).toLocaleString();
        document.getElementById('timestamp').textContent = timestamp;

        // Show results
        this.resultsElement.style.display = 'block';
    }

    showError(message) {
        this.errorElement.textContent = message;
        this.errorElement.style.display = 'block';
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CountryWeatherApp();
});