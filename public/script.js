// 🌦️ Weather App Script (WeatherAPI.com)
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("weather-form");
  const cityInput = document.getElementById("city-input");
  const result = document.getElementById("weather-result");
  const headline = document.getElementById("headline-text");

  // API key and base URL
  const apiKey = "a4833d6ad575461098d103228251610";
  const baseUrl = "https://api.weatherapi.com/v1/current.json";

  // Animated rotating navbar colors
  const navbar = document.getElementById("navbar");
  const colors = [
    "bg-blue-700/60",
    "bg-purple-700/60",
    "bg-indigo-700/60",
    "bg-teal-700/60",
    "bg-rose-700/60",
  ];
  let colorIndex = 0;
  setInterval(() => {
    navbar.classList.remove(...colors);
    colorIndex = (colorIndex + 1) % colors.length;
    navbar.classList.add(colors[colorIndex]);
  }, 10000);

  // Animated headline
  const messages = [
    "🌤️ Stay hydrated — it’s a warm day out there!",
    "🌧️ Don’t forget your umbrella — rain may surprise you.",
    "🌬️ Windy conditions expected — secure loose items.",
    "☀️ UV levels are high — wear sunscreen if outdoors.",
  ];
  let msgIndex = 0;
  setInterval(() => {
    headline.textContent = messages[msgIndex];
    msgIndex = (msgIndex + 1) % messages.length;
  }, 5000);
  headline.textContent = messages[0];

  // Fetch weather function (reusable)
  async function fetchWeather(city) {
    try {
      const response = await fetch(`${baseUrl}?key=${apiKey}&q=${city}`);
      const data = await response.json();

      if (data.error) {
        result.innerHTML = `<p class="text-red-400">City not found. Try again.</p>`;
      } else {
        const { location, current } = data;
        result.innerHTML = `
          <div class="bg-white/20 backdrop-blur-md p-6 rounded-2xl shadow-lg w-80 text-center animate-fadeIn">
            <h2 class="text-2xl font-bold mb-2">${location.name}, ${location.country}</h2>
            <p class="text-lg mb-2">${current.condition.text}</p>
            <img src="https:${current.condition.icon}" alt="weather icon" class="mx-auto mb-2 w-16 h-16" />
            <p class="text-3xl font-semibold mb-2">${current.temp_c}°C</p>
            <p>Humidity: ${current.humidity}%</p>
            <p>Wind: ${current.wind_kph} km/h</p>
          </div>
        `;
      }
    } catch (error) {
      result.innerHTML = `<p class="text-red-400">Error fetching weather data. Please try again.</p>`;
      console.error(error);
    }
  }

  // Handle form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (!city) {
      result.innerHTML = `<p class="text-red-400">Please enter a city name.</p>`;
      return;
    }
    fetchWeather(city);
  });

  // Mobile menu toggle (from your earlier code)
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  const menuIcon = document.getElementById("menu-icon");
  const closeIcon = document.getElementById("close-icon");

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuIcon.classList.toggle("hidden");
    closeIcon.classList.toggle("hidden");
  });

  //  Default weather for Kumasi on page load
  fetchWeather("Kumasi");
});
