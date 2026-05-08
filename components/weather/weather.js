const WEATHER_API_KEY = '30d49ab249b5184e324a1e55483c08d0';

export function initWeather() {
  const weatherSection = document.getElementById('weather-section');
  const cityInput = weatherSection.querySelector('input[placeholder*="city"]');
  const getWeatherBtn = weatherSection.querySelector('button');
  const weatherInfo = weatherSection.querySelector('.weather-info');
  const cityName = weatherSection.querySelector('.weather-city-name');
  const temperature = weatherSection.querySelector('.weather-temperature');
  const description = weatherSection.querySelector('.weather-description');
  const errorMessage = weatherSection.querySelector('.weather-error');

  getWeatherBtn.addEventListener('click', fetchAndDisplayWeather);
  cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') fetchAndDisplayWeather();
  });

  async function fetchAndDisplayWeather() {
    const city = cityInput.value.trim();
    if (!city) return;

    try {
      const weatherData = await fetchWeatherData(city);
      displayWeatherData(weatherData);
      cityInput.value = '';
    } catch (error) {
      showError();
    }
  }

  async function fetchWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${WEATHER_API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('City not found');
    return await response.json();
  }

  function displayWeatherData(data) {
    const { name, main, weather } = data;
    cityName.textContent = name;
    temperature.textContent = `${main.temp}°C`;
    description.textContent = weather[0].description;

    weatherInfo.classList.remove('hidden');
    errorMessage.classList.add('hidden');
  }

  function showError() {
    weatherInfo.classList.add('hidden');
    errorMessage.classList.remove('hidden');
  }
}
