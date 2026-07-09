
const apiKey = '3d5671a80cd6b222622d4b52ffeec047';


const searchInput = document.getElementById('cityInput');
const searchButton = document.getElementById('searchButton');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const precipitation = document.getElementById('precipitation');
const statusMessage = document.getElementById('statusMessage');
const cityRow = document.getElementById('cityRow');
const tempRow = document.getElementById('tempRow');
const descRow = document.getElementById('descRow');
const humidityRow = document.getElementById('humidityRow');
const precipRow = document.getElementById('precipRow');

searchButton.addEventListener('click', fetchWeather);
searchInput.addEventListener('keydown', (e) => { 
    if (e.key === 'Enter') fetchWeather(); 
});

function fetchWeather() {
  const city = searchInput.value.trim();
  if (!city) {
    statusMessage.textContent = 'Please type a city name.';
    cityRow.hidden = true;
    tempRow.hidden = true;
    descRow.hidden = true;
    return;
  }

  statusMessage.textContent = 'Loading...';
  cityRow.hidden = true;
  tempRow.hidden = true;
  descRow.hidden = true;
  humidityRow.hidden = true;
  precipRow.hidden = true;

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`)
    .then((res) => {
      if (!res.ok) throw new Error('City not found');
      return res.json();
    })
    .then((data) => {
      cityName.textContent = data.name;
      temperature.textContent = Math.round(data.main.temp) + '°C';
      description.textContent = data.weather[0].description;
      humidity.textContent = data.main.humidity + '%';

      const rainValue = data.rain?.['1h'] ?? data.rain?.['3h'] ?? 0;
      const snowValue = data.snow?.['1h'] ?? data.snow?.['3h'] ?? 0;
      const precipValue = Math.max(rainValue, snowValue);
      precipitation.textContent = `${precipValue.toFixed(1)} mm`;

      cityRow.hidden = false;
      tempRow.hidden = false;
      descRow.hidden = false;
      humidityRow.hidden = false;
      precipRow.hidden = false;
      statusMessage.textContent = '';
      searchInput.value = '';
    })
    .catch(() => {
      statusMessage.textContent = 'City not found. Try again.';
      cityName.textContent = '--';
      temperature.textContent = '--';
      description.textContent = '--';
      humidity.textContent = '--';
      precipitation.textContent = '--';
      cityRow.hidden = true;
      tempRow.hidden = true;
      descRow.hidden = true;
      humidityRow.hidden = true;
      precipRow.hidden = true;
    });
}