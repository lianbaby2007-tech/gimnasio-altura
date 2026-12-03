// Menú móvil
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', false);
}));

// Horarios con filtro por día
const clases = [
  {dia:'Lunes', hora:'07:00', nombre:'Fuerza'},
  {dia:'Lunes', hora:'19:00', nombre:'Spinning'},
  {dia:'Martes', hora:'07:00', nombre:'Funcional'},
  {dia:'Martes', hora:'20:00', nombre:'Yoga'},
  {dia:'Miércoles', hora:'07:00', nombre:'Fuerza'},
  {dia:'Miércoles', hora:'19:00', nombre:'Funcional'},
  {dia:'Jueves', hora:'07:00', nombre:'Spinning'},
  {dia:'Jueves', hora:'20:00', nombre:'Yoga'},
  {dia:'Viernes', hora:'18:00', nombre:'Funcional'},
  {dia:'Viernes', hora:'19:30', nombre:'Fuerza'}
];
const lista = document.getElementById('schedule');
function mostrar(dia) {
  lista.innerHTML = '';
  clases.filter(c => dia === 'todos' || c.dia === dia).forEach(c => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${c.nombre}</strong><span>${c.dia} · ${c.hora}</span>`;
    lista.appendChild(li);
  });
}
document.querySelectorAll('.chip').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  mostrar(btn.dataset.dia);
}));
mostrar('todos');

// Calculadora de IMC
document.getElementById('calc').addEventListener('click', () => {
  const peso = parseFloat(document.getElementById('peso').value);
  const cm = parseFloat(document.getElementById('altura').value);
  const out = document.getElementById('imcOut');
  if (!peso || !cm || peso < 20 || cm < 100) {
    out.textContent = 'Ingresa un peso (kg) y una estatura (cm) válidos.';
    return;
  }
  const imc = peso / Math.pow(cm / 100, 2);
  let cat = 'sobrepeso';
  if (imc < 18.5) cat = 'bajo peso';
  else if (imc < 25) cat = 'peso normal';
  else if (imc >= 30) cat = 'obesidad';
  out.textContent = `Tu IMC es ${imc.toFixed(1)}: ${cat}.`;
});

// Validación del formulario
const form = document.getElementById('form');
function error(id, msg) {
  document.getElementById('e-' + id).textContent = msg;
  document.getElementById(id).classList.toggle('invalid', !!msg);
  return !msg;
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const nombre = form.nombre.value.trim();
  const email = form.email.value.trim();
  const tel = form.tel.value.trim();
  const v1 = error('nombre', nombre.length < 3 ? 'Escribe tu nombre completo.' : '');
  const v2 = error('email', /^\S+@\S+\.\S+$/.test(email) ? '' : 'Escribe un correo válido, por ejemplo nombre@correo.com.');
  const v3 = error('tel', /^[67]\d{7}$/.test(tel) ? '' : 'Escribe 8 dígitos que empiecen con 6 o 7.');
  const ok = document.getElementById('ok');
  if (v1 && v2 && v3) {
    ok.textContent = `¡Listo, ${nombre.split(' ')[0]}! Te contactaremos para tu semana gratis.`;
    form.reset();
  } else {
    ok.textContent = '';
  }
});
