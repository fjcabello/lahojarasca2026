/* ─── Cuenta atrás ─────────────────────────────────────── */
// Fechas fijas en hora peninsular de invierno (+01:00)
const LLEGADA     = Date.parse('2026-12-30T13:00:00+01:00');
const NOCHEVIEJA  = Date.parse('2026-12-31T00:00:00+01:00');
const CAMPANADAS  = Date.parse('2027-01-01T00:00:00+01:00');
const SALIDA      = Date.parse('2027-01-03T12:00:00+01:00');

const cd        = document.getElementById('countdown');
const cdLabel   = document.getElementById('cd-label');
const cdMensaje = document.getElementById('cd-message');

function estadoCuenta(now) {
  if (now >= SALIDA)     return { mensaje: '¡Feliz 2027!' };
  if (now >= CAMPANADAS) return { mensaje: '¡Ya estamos aquí!' };
  if (now >= NOCHEVIEJA) return { label: 'Para las campanadas', target: CAMPANADAS };
  if (now >= LLEGADA)    return { mensaje: '¡Ya estamos aquí!' };
  return { label: 'Para llegar a la casa', target: LLEGADA };
}

function pintarCuenta() {
  const now = Date.now();
  const estado = estadoCuenta(now);

  cd.hidden        = !estado.target;
  cdLabel.hidden   = !estado.target;
  cdMensaje.hidden = !estado.mensaje;

  if (!estado.target) {
    cdMensaje.textContent = estado.mensaje;
    return;
  }

  cdLabel.textContent = estado.label;
  const s = Math.floor((estado.target - now) / 1000);
  const pad = n => String(n).padStart(2, '0');
  const dias = Math.floor(s / 86400);
  document.getElementById('cd-days').textContent    = dias;
  document.getElementById('cd-days-label').textContent = dias === 1 ? 'Día' : 'Días';
  document.getElementById('cd-hours').textContent   = pad(Math.floor(s / 3600) % 24);
  document.getElementById('cd-minutes').textContent = pad(Math.floor(s / 60) % 60);
  document.getElementById('cd-seconds').textContent = pad(s % 60);
}

pintarCuenta();
setInterval(pintarCuenta, 1000);

/* ─── Animaciones de entrada ───────────────────────────── */
// El contenido solo se oculta si el navegador puede volver a mostrarlo
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* ─── Checklist del equipaje ───────────────────────────── */
const CLAVE = 'findeano2026-equipaje';

function leerMarcados() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(datos) ? datos : [];
  } catch (e) {
    return [];
  }
}

const casillas = document.querySelectorAll('#checklist input[type="checkbox"]');
const marcados = leerMarcados();

casillas.forEach(casilla => {
  casilla.checked = marcados.includes(casilla.value);
  casilla.addEventListener('change', () => {
    const valores = [...casillas].filter(c => c.checked).map(c => c.value);
    try {
      localStorage.setItem(CLAVE, JSON.stringify(valores));
    } catch (e) {
      // Sin almacenamiento (modo privado...): la lista funciona, pero no se guarda
    }
  });
});
