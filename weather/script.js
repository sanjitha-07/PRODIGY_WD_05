const apiKey = "b6bcc6fc3bb4cf04273ead5be8b9f623";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const geoBtn = document.getElementById("geo-btn");
const unitSelect = document.getElementById("unit-select");
const loading = document.getElementById("loading");
const weatherSection = document.getElementById("weather-section");

const cityName = document.getElementById("city-name");
const dateTime = document.getElementById("date-time");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const weatherIcon = document.getElementById("weather-icon");

const heatIndex = document.getElementById("heat-index");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const pressure = document.getElementById("pressure");
const lastUpdated = document.getElementById("last-updated");
const dynamicBg = document.getElementById("dynamic-bg");

let units = "metric";
let currentData = null;


function formatDateTime() {
  return new Date().toLocaleString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function updateBackground(weather) {
  const backgrounds = {
    Clear: "url('https://placehold.co/1920x1080/png?text=Sunny+Sky')",
    Rain: "url('https://placehold.co/1920x1080/png?text=Rainy+Weather')",
    Clouds: "url('https://placehold.co/1920x1080/png?text=Cloudy+Day')",
    Snow: "url('https://placehold.co/1920x1080/png?text=Snowy+Landscape')",
    Thunderstorm: "url('https://placehold.co/1920x1080/png?text=Thunderstorm')",
    Mist: "url('https://placehold.co/1920x1080/png?text=Misty+Morning')",
  };
  dynamicBg.style.backgroundImage = backgrounds[weather] || backgrounds.Clear;
}

async function fetchWeather(city) {
  if (!city) return alert("Please enter a city name!");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}&units=${units}`;

  try {
    loading.classList.remove("hidden");
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    currentData = data;
    displayWeather(data);
  } catch (err) {
    alert(err.message);
  } finally {
    loading.classList.add("hidden");
  }
}

function displayWeather(data) {
  weatherSection.classList.remove("hidden");

  cityName.textContent = `${data.name}, ${data.sys.country}`;
  dateTime.textContent = formatDateTime();
  description.textContent = data.weather[0].description;
  temperature.textContent = `${Math.round(data.main.temp)}°${
    units === "metric" ? "C" : units === "imperial" ? "F" : "K"
  }`;
  heatIndex.textContent = `${Math.round(data.main.feels_like)}°`;
  humidity.textContent = `${data.main.humidity}%`;
  windSpeed.textContent = `${data.wind.speed} ${
    units === "metric" ? "km/h" : units === "imperial" ? "mph" : "m/s"
  }`;
  pressure.textContent = `${data.main.pressure} hPa`;

  weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
  updateBackground(data.weather[0].main);
  lastUpdated.textContent = new Date().toLocaleTimeString();
}

searchBtn.addEventListener("click", () => fetchWeather(cityInput.value.trim()));
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") fetchWeather(cityInput.value.trim());
});

geoBtn.addEventListener("click", () => {
  if (!navigator.geolocation)
    return alert("Geolocation not supported by your browser.");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
    },
    () => alert("Unable to get your location.")
  );
});

unitSelect.addEventListener("change", () => {
  units = unitSelect.value;
  if (currentData) displayWeather(currentData);
});


async function fetchWeatherByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${units}`;
  try {
    loading.classList.remove("hidden");
    const response = await fetch(url);
    if (!response.ok) throw new Error("Unable to fetch weather by location");

    const data = await response.json();
    currentData = data;
    displayWeather(data);
  } catch (err) {
    alert(err.message);
  } finally {
    loading.classList.add("hidden");
  }
}
