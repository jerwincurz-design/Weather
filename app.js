const API_KEY = "c78977dcb32cac75266a691c57e3cc4f";

const cityEl = document.getElementById("city");
const tempEl = document.getElementById("temp");
const iconEl = document.getElementById("icon");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const daysEl = document.getElementById("days");

const input = document.getElementById("cityInput");
const dropdown = document.getElementById("dropdown");
const themeBtn = document.getElementById("themeBtn");

async function fetchWeather(lat, lon){
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
  );
  const data = await res.json();

  const cur = data.list[0];
  cityEl.textContent = data.city.name;
  tempEl.textContent = Math.round(cur.main.temp) + "°";
  humidityEl.textContent = cur.main.humidity;
  windEl.textContent = cur.wind.speed;
  iconEl.textContent = iconFor(cur.weather[0].main);

  renderDays(data.list);
}

function iconFor(main){
  if(main.includes("Cloud")) return "☁️";
  if(main.includes("Rain")) return "🌧️";
  if(main.includes("Snow")) return "❄️";
  return "☀️";
}

function renderDays(list){
  daysEl.innerHTML = "";
  const seen = new Set();

  list.forEach(item=>{
    const d = new Date(item.dt_txt).toDateString();
    if(seen.has(d)) return;
    seen.add(d);

    const div = document.createElement("div");
    div.className = "day";
    div.innerHTML = `
      <span>${d.split(" ")[0]}</span>
      <span>${iconFor(item.weather[0].main)}</span>
      <span>${Math.round(item.main.temp)}°</span>
    `;
    daysEl.appendChild(div);
  });
}

/* CITY SEARCH */
input.addEventListener("input", async ()=>{
  const q = input.value.trim();
  if(!q){ dropdown.style.display="none"; return; }

  const res = await fetch(
    `https://api.openweathermap.org/geo/1.0/direct?q=${q}&limit=5&appid=${API_KEY}`
  );
  const cities = await res.json();

  dropdown.innerHTML = "";
  cities.forEach(c=>{
    const div = document.createElement("div");
    div.textContent = `${c.name}, ${c.country}`;
    div.onclick = ()=>{
      dropdown.style.display="none";
      input.value = c.name;
      fetchWeather(c.lat, c.lon);
    };
    dropdown.appendChild(div);
  });
  dropdown.style.display = "block";
});

/* THEME */
themeBtn.onclick = ()=> document.body.classList.toggle("day");

/* BOOT WITH MANILA */
fetchWeather(14.5995, 120.9842);