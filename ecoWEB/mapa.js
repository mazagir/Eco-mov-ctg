// Creamos el mapa al cargar la página
let map; // la hacemos global
document.addEventListener('DOMContentLoaded', function() {
  map = L.map('mapid').setView([10.391049, -75.479426], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);

  // Marcadores de ejemplo iniciales
  const incidencias = [
    { tipo:'Hueco', coords:[10.393, -75.479], desc:'Hueco grande en la Av. Pedro de Heredia' },
    { tipo:'Trancón', coords:[10.401, -75.484], desc:'Trancón en Bocagrande' },
    { tipo:'Bloqueo', coords:[10.389, -75.512], desc:'Bloqueo temporal sector Manga' }
  ];

  incidencias.forEach(i=>{
    L.marker(i.coords).addTo(map)
      .bindPopup(`<b>${i.tipo}</b><br>${i.desc}`);
  });

  // Ruta alternativa de ejemplo
  var rutaCoords = [
    [10.392, -75.479],
    [10.395, -75.482],
    [10.398, -75.485],
    [10.401, -75.488]
  ];

  var ruta = L.polyline(rutaCoords, {
    color: '#4FB3BF',
    weight: 5,
    opacity: 0.7
  }).addTo(map);

  map.fitBounds(ruta.getBounds());
});
