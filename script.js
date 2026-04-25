// Note: If you see "Invalid API key," wait 2 hours from key creation (until ~08:33 PM IST) or generate a new key at https://openweathermap.org/
const apiKey = 'c849a2c55f73a9f29b18229c6e95c60f'; // Your active API key
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';

const searchBox = document.querySelector('#city-input');
const searchBtn = document.querySelector('#search-btn');
const weatherDetails = document.querySelector('.weather-details');
const errorMsg = document.querySelector('.error');
const weatherIcon = document.querySelector('.weather-icon');
const cityElement = document.querySelector('.city');
const tempElement = document.querySelector('.temp');
const descriptionElement = document.querySelector('.description');
const humidityElement = document.querySelector('.humidity');
const windElement = document.querySelector('.wind');

// SVG Icons for different weather conditions
const weatherIcons = {
    Clear: `
        <svg class="sun" viewBox="0 0 100 100" fill="none" stroke="#facc15" stroke-width="4">
            <circle cx="50" cy="50" r="20" fill="#facc15"/>
            <line x1="50" y1="10" x2="50" y2="30"/>
            <line x1="50" y1="70" x2="50" y2="90"/>
            <line x1="10" y1="50" x2="30" y2="50"/>
            <line x1="70" y1="50" x2="90" y2="50"/>
            <line x1="20" y1="20" x2="30" y2="30"/>
            <line x1="70" y1="70" x2="80" y2="80"/>
            <line x1="20" y1="80" x2="30" y2="70"/>
            <line x1="70" y1="30" x2="80" y2="20"/>
        </svg>
    `,
    Clouds: `
        <svg class="cloud" viewBox="0 0 100 100" fill="#fff">
            <path d="M75 40c0-10-8-18-18-18-7 0-13 4-16 10-1-1-3-2-5-2-5 0-9 4-9 9 0 1 0 2 1 3-6 2-10 8-10 14 0 9 7 16 16 16h28c11 0 20-9 20-20 0-8-5-15-12-18z"/>
        </svg>
    `,
    Rain: `
        <svg class="rain" viewBox="0 0 100 100" fill="none" stroke="#60a5fa" stroke-width="4">
            <path d="M75 40c0-10-8-18-18-18-7 0-13 4-16 10-1-1-3-2-5-2-5 0-9 4-9 9 0 1 0 2 1 3-6 2-10 8-10 14 0 9 7 16 16 16h28c11 0 20-9 20-20 0-8-5-15-12-18z" fill="#fff"/>
            <path d="M40 60l-5 20"/>
            <path d="M50 60l-5 20"/>
            <path d="M60 60l-5 20"/>
        </svg>
    `,
    Snow: `
        <svg class="snow" viewBox="0 0 100 100" fill="none" stroke="#fff" stroke-width="4">
            <path d="M75 40c0-10-8-18-18-18-7 0-13 4-16 10-1-1-3-2-5-2-5 0-9 4-9 9 0 1 0 2 1 3-6 2-10 8-10 14 0 9 7 16 16 16h28c11 0 20-9 20-20 0-8-5-15-12-18z" fill="#fff"/>
            <circle cx="40" cy="65" r="3"/>
            <circle cx="50" cy="65" r="3"/>
            <circle cx="60" cy="65" r="3"/>
        </svg>
    `,
    Mist: `
        <svg class="mist" viewBox="0 0 100 100" fill="none" stroke="#d1d5db" stroke-width="4">
            <path d="M20 50h60"/>
            <path d="M10 60h80"/>
            <path d="M30 70h50"/>
        </svg>
    `
};

async function checkWeather(city) {
    try {
        const encodedCity = encodeURIComponent(city);
        const response = await fetch(apiUrl + encodedCity + `&appid=${apiKey}`);
        const data = await response.json();

        console.log('API Response:', data);

        if (data.cod === 200) {
            weatherDetails.style.display = 'block';
            errorMsg.style.display = 'none';

            cityElement.innerHTML = `${data.name}, ${data.sys.country}`;
            tempElement.innerHTML = `${Math.round(data.main.temp)}°C`;
            descriptionElement.innerHTML = data.weather[0].description;
            humidityElement.innerHTML = `<i class="fas fa-tint"></i> ${data.main.humidity}%`;
            windElement.innerHTML = `<i class="fas fa-wind"></i> ${data.wind.speed} km/h`;

            const weatherMain = data.weather[0].main;
            weatherIcon.innerHTML = weatherIcons[weatherMain] || weatherIcons.Clouds;
        } else {
            weatherDetails.style.display = 'none';
            errorMsg.style.display = 'block';
            errorMsg.innerHTML = data.message === 'city not found'
                ? 'City not found. Please check the city name.'
                : data.message === 'Invalid API key'
                ? 'Invalid API key. Please wait 2 hours from key creation (~08:33 PM IST) or generate a new key at https://openweathermap.org.'
                : `Error: ${data.message}`;
        }
    } catch (error) {
        console.error('Error fetching weather data:', error);
        weatherDetails.style.display = 'none';
        errorMsg.style.display = 'block';
        errorMsg.innerHTML = 'Unable to connect to the weather service. Check your internet connection.';
    }
}

searchBtn.addEventListener('click', () => {
    const city = searchBox.value.trim();
    if (city) {
        checkWeather(city);
    } else {
        weatherDetails.style.display = 'none';
        errorMsg.style.display = 'block';
        errorMsg.innerHTML = 'Please enter a city name.';
    }
});

searchBox.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = searchBox.value.trim();
        if (city) {
            checkWeather(city);
        } else {
            weatherDetails.style.display = 'none';
            errorMsg.style.display = 'block';
            errorMsg.innerHTML = 'Please enter a city name.';
        }
    }
});