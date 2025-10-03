const urls = {
  madrid: 'https://timeapi.io/api/Time/current/zone?timeZone=Europe/Madrid',
  brasil: 'https://timeapi.io/api/Time/current/zone?timeZone=America/Sao_Paulo'
};

function fetchTime(city, url) {
  fetch(url)
    .then(res => res.json())
    .then(data => {
      const current = new Date(data.dateTime); // hora real de la API
      // Guardar en localStorage
      localStorage.setItem(city, JSON.stringify({
        datetime: current,
        timestamp: Date.now()
      }));
      renderTime(city, current);
    })
    .catch(() => {
      // Modo offline
      const cache = JSON.parse(localStorage.getItem(city));
      if (cache) {
        // Calcular la hora simulada sumando el tiempo transcurrido
        const elapsed = Date.now() - cache.timestamp;
        const simulated = new Date(new Date(cache.datetime).getTime() + elapsed);
        renderTime(city, simulated, true);
      } else {
        document.getElementById(city).textContent = `${city}: No hay datos`;
      }
    });
}

function renderTime(city, datetime, offline = false) {
  document.getElementById(city).textContent =
    `${city.toUpperCase()}: ${datetime.toLocaleTimeString()} ${offline ? '(Offline)' : ''}`;
}

// Actualizar cada segundo
setInterval(() => {
  fetchTime('madrid', urls.madrid);
  fetchTime('brasil', urls.brasil);
}, 1000);

// Primera carga
fetchTime('madrid', urls.madrid);
fetchTime('brasil', urls.brasil);
