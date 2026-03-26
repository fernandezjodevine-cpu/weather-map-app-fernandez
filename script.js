const apiKey = "3a9728b36f645a36d34f6ef4e0438809";

async function getWeather() {
  const city = document.getElementById("city").value.trim();
  const result = document.getElementById("result");

  if (!city) {
    result.innerHTML = '<p class="error">Please enter a city</p>';
    return;
  }

  result.innerHTML = "Loading...";

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) throw new Error("City not found");

    const data = await response.json();

    result.innerHTML = `
      <h3>${data.name}</h3>
      <p>🌡️ ${data.main.temp}°C</p>
      <p>☁️ ${data.weather[0].description}</p>
    `;

    showMap(data.coord.lat, data.coord.lon);

  } catch (error) {
    result.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

function showMap(lat, lon) {
  const map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: lat, lng: lon },
    zoom: 10,
  });

  new google.maps.Marker({
    position: { lat: lat, lng: lon },
    map: map,
  });
}