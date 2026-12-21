/* ==========================================================================
   NexBooking Static Showcase & Guide Interactivity
   ========================================================================== */

const CLIENT_STEPS = [
  {
    step: 1,
    badge: 'Paso 1 de 6 · Servicio',
    title: '1. Elegir servicio con duración y precio claros',
    description:
      'El cliente visualiza únicamente los servicios activos (Consulta inicial, Sesión estándar o Sesión extendida) con su descripción, duración exacta y precio antes de agendar.',
    points: [
      'Cada servicio define su duración (30, 60 o 90 min) para calcular huecos reales.',
      'Al seleccionar una tarjeta, la barra lateral "Tu selección" se actualiza al instante.',
      'Si el cliente cambia de servicio, la fecha y horario se recalibran automáticamente.',
    ],
    img: './assets/capturas/02-paso1-servicio.png',
    alt: 'Paso 1 del asistente de reservas mostrando la selección de Sesión estándar',
  },
  {
    step: 2,
    badge: 'Paso 2 de 6 · Fecha',
    title: '2. Calendario inteligente sin días inválidos',
    description:
      'El sistema evalúa cada día del mes y bloquea automáticamente fechas pasadas, días no laborables y jornadas que ya no tienen cupos compatibles con la duración elegida.',
    points: [
      'Evita que el cliente pida citas en días cerrados o sin disponibilidad real.',
      'Muestra el mes actual y permite avanzar a meses futuros con un clic.',
      'Mantiene visible el servicio elegido, duración y precio en la barra lateral.',
    ],
    img: './assets/capturas/03-paso2-fecha.png',
    alt: 'Paso 2 del asistente mostrando el calendario mensual con días disponibles y bloqueados',
  },
  {
    step: 3,
    badge: 'Paso 3 de 6 · Horario',
    title: '3. Horarios disponibles calculados en tiempo real',
    description:
      'Una vez elegida la fecha, NexBooking genera los bloques libres según el horario comercial configurado (por ejemplo, 09:00 a 18:00) y descuenta al instante los turnos ya ocupados.',
    points: [
      'Cero cruces de agenda: los horarios reservados desaparecen automáticamente.',
      'Considera la duración total del servicio para no invadir la siguiente cita.',
      'Experiencia ágil tanto en escritorio como en teléfono móvil.',
    ],
    img: './assets/capturas/04-paso3-horario.png',
    alt: 'Paso 3 del asistente mostrando los horarios disponibles para el día seleccionado',
  },
  {
    step: 4,
    badge: 'Paso 4 de 6 · Datos',
    title: '4. Captura ordenada de datos del cliente',
    description:
      'En lugar de pedir información suelta por chat, el sistema solicita nombre, correo electrónico y teléfono con validación inmediata de campos obligatorios.',
    points: [
      'Valida formato de correo y datos mínimos antes de avanzar.',
      'Cada reserva queda vinculada a un perfil de cliente para futuras visitas.',
      'El cliente siempre ve en la barra lateral qué servicio, día y hora está reservando.',
    ],
    img: './assets/capturas/05-paso4-datos.png',
    alt: 'Paso 4 del asistente con el formulario de datos de contacto del cliente completado',
  },
  {
    step: 5,
    badge: 'Paso 5 de 6 · Revisión',
    title: '5. Revisión transparente antes de confirmar',
    description:
      'El cliente comprueba servicio, precio, fecha, horario y datos de contacto en un único resumen, con accesos directos para corregir cualquier dato sin perder su progreso.',
    points: [
      'Reduce cancelaciones por equivocaciones de fecha o servicio.',
      'Botones rápidos para cambiar servicio, fecha/hora o datos de contacto.',
      'Verificación final de disponibilidad justo antes de registrar el turno.',
    ],
    img: './assets/capturas/06-paso5-resumen.png',
    alt: 'Paso 5 del asistente mostrando la pantalla de revisión final antes de confirmar',
  },
  {
    step: 6,
    badge: 'Paso 6 de 6 · Confirmación',
    title: '6. Confirmación inmediata y bloqueo automático',
    description:
      'Al confirmar, se genera un código único de reserva (como NB-2026-011), el horario queda bloqueado para nuevos clientes y la cita aparece en el panel administrativo.',
    points: [
      'Entrega un código de referencia claro e inmediato al cliente.',
      'Inicia con estado Pendiente para su seguimiento y aprobación en Administración.',
      'Actualiza automáticamente métricas, listado y calendario del negocio.',
    ],
    img: './assets/capturas/07-paso6-confirmacion.png',
    alt: 'Paso 6 del asistente mostrando el código de confirmación generado NB-2026-011',
  },
];

const ADMIN_VIEWS = {
  resumen: {
    title: 'Resumen operativo y métricas en tiempo real',
    desc: 'Visualiza al instante el total de reservas, pendientes por confirmar, confirmadas, canceladas, volumen de los últimos 7 días, distribución por estado y los servicios más solicitados.',
    img: './assets/capturas/08-admin-dashboard.png',
    alt: 'Panel administrativo de NexBooking en la vista Resumen con KPIs y gráfico de 7 días',
  },
  reservas: {
    title: 'Gestión centralizada de reservas con filtros y acciones rápidas',
    desc: 'Busca por código, cliente o correo; filtra por estado, servicio o rango de fechas; y confirma, completa o cancela citas con un clic sin buscar conversaciones antiguas.',
    img: './assets/capturas/09-admin-reservas.png',
    alt: 'Panel administrativo en la vista Reservas con tabla, filtros y botones de acción',
  },
  calendario: {
    title: 'Calendario semanal y vista diaria de ocupación',
    desc: 'Controla toda la semana de trabajo de un vistazo: cada tarjeta muestra horario, estado, nombre del cliente y servicio contratado para anticipar picos de demanda.',
    img: './assets/capturas/10-admin-calendario.png',
    alt: 'Panel administrativo en la vista Calendario semanal con reservas por día',
  },
  servicios: {
    title: 'Catálogo editable conectado al flujo público',
    desc: 'Crea nuevos servicios o ajusta duración, precio y estado activo/inactivo. Cualquier cambio en Administración actualiza automáticamente lo que ven tus clientes al reservar.',
    img: './assets/capturas/11-admin-servicios.png',
    alt: 'Panel administrativo en la vista Servicios con edición de catálogo',
  },
};

// All screenshots indexed for lightbox navigation
const ALL_SCREENSHOTS = [
  {
    title: 'Vista principal · Hero y acceso rápido al asistente',
    caption: 'Portada limpia con propuesta clara y vista previa en 3 pasos.',
    img: './assets/capturas/01-hero-inicio.png',
  },
  ...CLIENT_STEPS.map((s) => ({
    title: s.title,
    caption: s.description,
    img: s.img,
  })),
  {
    title: 'Admin · ' + ADMIN_VIEWS.resumen.title,
    caption: ADMIN_VIEWS.resumen.desc,
    img: ADMIN_VIEWS.resumen.img,
  },
  {
    title: 'Admin · ' + ADMIN_VIEWS.reservas.title,
    caption: ADMIN_VIEWS.reservas.desc,
    img: ADMIN_VIEWS.reservas.img,
  },
  {
    title: 'Admin · ' + ADMIN_VIEWS.calendario.title,
    caption: ADMIN_VIEWS.calendario.desc,
    img: ADMIN_VIEWS.calendario.img,
  },
  {
    title: 'Admin · ' + ADMIN_VIEWS.servicios.title,
    caption: ADMIN_VIEWS.servicios.desc,
    img: ADMIN_VIEWS.servicios.img,
  },
];

let currentStepIndex = 0;
let currentModalIndex = 0;

function renderClientStep(index) {
  currentStepIndex = (index + CLIENT_STEPS.length) % CLIENT_STEPS.length;
  const data = CLIENT_STEPS[currentStepIndex];

  document.querySelectorAll('.stepper-item').forEach((btn, idx) => {
    btn.classList.toggle('is-current', idx === currentStepIndex);
    btn.setAttribute('aria-selected', idx === currentStepIndex ? 'true' : 'false');
  });

  const imgEl = document.getElementById('walkthrough-img');
  const urlEl = document.getElementById('walkthrough-url');
  const badgeEl = document.getElementById('walkthrough-badge');
  const titleEl = document.getElementById('walkthrough-title');
  const descEl = document.getElementById('walkthrough-desc');
  const pointsEl = document.getElementById('walkthrough-points');
  const triggerEl = document.getElementById('walkthrough-trigger');

  if (imgEl) {
    imgEl.src = data.img;
    imgEl.alt = data.alt;
  }
  if (urlEl) urlEl.textContent = `nexbooking.app/reservas · paso-${data.step}`;
  if (badgeEl) badgeEl.textContent = data.badge;
  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.description;
  if (pointsEl) {
    pointsEl.innerHTML = data.points.map((p) => `<li>${p}</li>`).join('');
  }
  if (triggerEl) {
    triggerEl.dataset.lightboxIndex = String(currentStepIndex + 1);
  }
}

function renderAdminView(key) {
  const data = ADMIN_VIEWS[key];
  if (!data) return;

  document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    const active = btn.dataset.adminTab === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  const imgEl = document.getElementById('admin-img');
  const titleEl = document.getElementById('admin-title');
  const descEl = document.getElementById('admin-desc');
  const urlEl = document.getElementById('admin-url');
  const triggerEl = document.getElementById('admin-trigger');

  const keysOrder = ['resumen', 'reservas', 'calendario', 'servicios'];
  const offset = 7 + keysOrder.indexOf(key);

  if (imgEl) {
    imgEl.src = data.img;
    imgEl.alt = data.alt;
  }
  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.desc;
  if (urlEl) urlEl.textContent = `nexbooking.app/admin/${key}`;
  if (triggerEl) {
    triggerEl.dataset.lightboxIndex = String(offset);
  }
}

function updateRoiCalculator() {
  const bookingsInput = document.getElementById('roi-bookings');
  const minutesInput = document.getElementById('roi-minutes');
  if (!bookingsInput || !minutesInput) return;

  const weeklyBookings = Number(bookingsInput.value);
  const minsPerManualBooking = Number(minutesInput.value);

  document.getElementById('roi-bookings-val').textContent = `${weeklyBookings} citas/semana`;
  document.getElementById('roi-minutes-val').textContent = `${minsPerManualBooking} min/cita`;

  const monthlyBookings = Math.round(weeklyBookings * 4.3);
  const hoursSaved = ((monthlyBookings * minsPerManualBooking) / 60).toFixed(1);
  const messagesAvoided = monthlyBookings * 5;
  const afterHoursBookings = Math.round(monthlyBookings * 0.35);

  document.getElementById('roi-hours').textContent = `${hoursSaved} hs`;
  document.getElementById('roi-messages').textContent = `${messagesAvoided}`;
  document.getElementById('roi-afterhours').textContent = `~${afterHoursBookings}`;
  document.getElementById('roi-monthly').textContent = `${monthlyBookings}`;
}

function openLightbox(index) {
  currentModalIndex = (index + ALL_SCREENSHOTS.length) % ALL_SCREENSHOTS.length;
  const item = ALL_SCREENSHOTS[currentModalIndex];
  const modal = document.getElementById('lightbox-modal');
  document.getElementById('lightbox-title').textContent = item.title;
  document.getElementById('lightbox-caption').textContent = item.caption;
  const img = document.getElementById('lightbox-img');
  img.src = item.img;
  img.alt = item.title;
  document.getElementById('lightbox-counter').textContent = `${currentModalIndex + 1} / ${ALL_SCREENSHOTS.length}`;
  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  // Stepper buttons
  document.querySelectorAll('.stepper-item').forEach((btn, idx) => {
    btn.addEventListener('click', () => renderClientStep(idx));
  });

  document.getElementById('walkthrough-prev')?.addEventListener('click', () => {
    renderClientStep(currentStepIndex - 1);
  });
  document.getElementById('walkthrough-next')?.addEventListener('click', () => {
    renderClientStep(currentStepIndex + 1);
  });

  // Admin tabs
  document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    btn.addEventListener('click', () => renderAdminView(btn.dataset.adminTab));
  });

  // ROI calculator
  document.getElementById('roi-bookings')?.addEventListener('input', updateRoiCalculator);
  document.getElementById('roi-minutes')?.addEventListener('input', updateRoiCalculator);

  // Lightbox triggers
  document.querySelectorAll('[data-lightbox-index]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.lightboxIndex || 0);
      openLightbox(idx);
    });
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => openLightbox(currentModalIndex - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => openLightbox(currentModalIndex + 1));
  document.getElementById('lightbox-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-modal') closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('lightbox-modal');
    if (!modal?.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentModalIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentModalIndex + 1);
  });

  renderClientStep(0);
  renderAdminView('resumen');
  updateRoiCalculator();
});
