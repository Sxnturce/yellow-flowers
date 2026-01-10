const center = document.querySelector(".center")

center.addEventListener("click", () => {
  const body = document.body
  Swal.fire({
    title: "Este peluche sera para ti",
    text: "Te amor eres muy especial para mi y quiero tenerte toda la vida.",
    imageUrl: "../image.webp",
    imageWidth: 250,
    imageHeight: 250,
    imageAlt: "Custom image",
    html: `
    <b>Te dedico esta musica.</b>
    <a class="song" href="https://www.youtube.com/watch?v=PD3gAjiqnMg&list=RDPD3gAjiqnMg&start_radio=1" target="_blank" >Escuchala mi amor.</a>
  `,
  });
  body.classList.remove("swal2-height-auto")
})




const phrases = [
  "Eres mía, Xiomara, y ese es mi mayor orgullo.",
  "No te comparto con nadie; tu amor me pertenece.",
  "Eres lo mejor de mi vida y no pienso soltarte.",
  "Tú y yo solos contra el mundo, como mi propiedad.",
  "Amo que seas mía y que yo sea tu único refugio.",
  "Nadie te mirará como yo, porque eres solo para mí.",
  "Eres mi tesoro privado y te cuidaré de todo.",
  "Ni el karma ni tu ex; tú eres mía por elección.",
  "Tu lugar es a mi lado, hoy y para siempre.",
  "Te quiero solo para mí, grabada en mi piel.",
  "Eres mi mundo entero y yo soy tu dueño.",
  "No hay espacio para nadie más, solo para mi Xiomara."
];

let phraseIndex = 0;

function detachPetal(event) {
  const petal = event.currentTarget;
  if (petal.classList.contains('falling')) return;

  const computedStyle = window.getComputedStyle(petal);
  petal.style.setProperty('--original-rotate', computedStyle.transform);
  petal.classList.add('falling');

  const phrase = document.createElement('div');
  phrase.classList.add('floating-phrase');
  phrase.textContent = phrases[phraseIndex % phrases.length];
  phraseIndex++;
  phrase.style.left = `${event.clientX}px`;
  phrase.style.top = `${event.clientY}px`;
  document.body.appendChild(phrase);

  petal.addEventListener('animationend', () => petal.remove());
  phrase.addEventListener('animationend', () => phrase.remove());
}

function createPetals() {
  const head = document.querySelector('.head');
  const layers = [
    { count: 16, className: 'petal-back', offset: 0 },
    { count: 16, className: 'petal-middle', offset: 11.25 },
    { count: 12, className: 'petal-front', offset: 15 }
  ];
  layers.forEach(layer => {
    for (let i = 0; i < layer.count; i++) {
      const petal = document.createElement('div');
      petal.classList.add('petal', layer.className);
      const angle = (360 / layer.count) * i + layer.offset;
      petal.style.transform = `translate(-50%, -100%) rotate(${angle}deg)`;
      if (layer.className === 'petal-front') {
        petal.classList.add('clickable');
        petal.addEventListener('click', detachPetal);
      }
      head.appendChild(petal);
    }
  });
}

const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

const centerDiv = document.querySelector('.center');
canvas.width = centerDiv.clientWidth;
canvas.height = centerDiv.clientHeight;

let particlesArray = [];

class Particle {
  constructor() {
    this.x = canvas.width / 2;
    this.y = canvas.height / 2;
    this.vx = (Math.random() - 0.5) * 1.5;
    this.vy = (Math.random() - 0.5) * 1.5;
    this.size = Math.random() * 3 + 1;
    this.life = 100;
    this.maxLife = 100;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= 1;
  }

  draw() {
    ctx.beginPath();
    ctx.globalAlpha = this.life / this.maxLife;
    ctx.fillStyle = '#ffd700';
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.closePath();
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particlesArray.length; i++) {
    particlesArray[i].update();
    particlesArray[i].draw();
  }
  particlesArray = particlesArray.filter(p => p.life > 0);
  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}

window.onload = () => {
  createPetals();

  setInterval(() => {
    for (let i = 0; i < 3; i++) {
      particlesArray.push(new Particle());
    }
  }, 300);

  animate();

  const nightModeToggle = document.getElementById('night-mode-toggle');
  nightModeToggle.addEventListener('click', () => {

    document.body.classList.toggle('night-mode');

    if (document.body.classList.contains('night-mode')) {
      nightModeToggle.textContent = 'Hacer de Dia ☀️';
    } else {
      nightModeToggle.textContent = 'Hacer de Noche 🌙';
    }
  });
};
