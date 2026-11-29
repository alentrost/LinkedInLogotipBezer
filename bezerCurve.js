const DEFAULTS = {
  badge: [
    { t: 'M', p: [22.225, 0] },
    { t: 'L', p: [1.771, 0] },
    { t: 'C', c1: [0.792, 0], c2: [0, 0.774], p: [0, 1.729], name: 'Zgornji levi kot badge' },
    { t: 'L', p: [0, 22.271] },
    { t: 'C', c1: [0, 23.227], c2: [0.792, 24], p: [1.771, 24], name: 'Spodnji levi kot badge' },
    { t: 'L', p: [22.222, 24] },
    { t: 'C', c1: [23.2, 24], c2: [24, 23.227], p: [24, 22.271], name: 'Spodnji desni kot badge' },
    { t: 'L', p: [24, 1.729] },
    { t: 'C', c1: [24, 0.774], c2: [23.2, 0], p: [22.222, 0], name: 'Zgornji desni kot badge' },
    { t: 'Z' }
  ],
  iDot: [
    { t: 'M', p: [5.337, 7.433] },
    { t: 'C', c1: [4.193, 7.433], c2: [3.274, 6.507], p: [3.274, 5.368], name: 'Pika i (spodaj levo)' },
    { t: 'C', c1: [3.274, 4.23], c2: [4.194, 3.305], p: [5.337, 3.305], name: 'Pika i (zgoraj levo)' },
    { t: 'C', c1: [6.477, 3.305], c2: [7.401, 4.23], p: [7.401, 5.368], name: 'Pika i (zgoraj desno)' },
    { t: 'C', c1: [7.401, 6.507], c2: [6.476, 7.433], p: [5.337, 7.433], name: 'Pika i (spodaj desno)' },
    { t: 'Z' }
  ],
  iStem: [
    { t: 'M', p: [7.119, 20.452] },
    { t: 'L', p: [3.555, 20.452] },
    { t: 'L', p: [3.555, 9] },
    { t: 'L', p: [7.119, 9] },
    { t: 'Z' }
  ],
  nLetter: [
    { t: 'M', p: [20.447, 20.452] },
    { t: 'L', p: [16.893, 20.452] },
    { t: 'L', p: [16.893, 14.883] },
    { t: 'C', c1: [16.893, 13.555], c2: [16.866, 11.846], p: [15.041, 11.846], name: 'Notranji lok n (desno)' },
    { t: 'C', c1: [13.188, 11.846], c2: [12.905, 13.291], p: [12.905, 14.785], name: 'Notranji lok n (levo)' },
    { t: 'L', p: [12.905, 20.452] },
    { t: 'L', p: [9.351, 20.452] },
    { t: 'L', p: [9.351, 9] },
    { t: 'L', p: [12.765, 9] },
    { t: 'L', p: [12.765, 10.561] },
    { t: 'L', p: [12.811, 10.561] },
    { t: 'C', c1: [13.288, 9.661], c2: [14.448, 8.711], p: [16.181, 8.711], name: 'Zunanji lok n (levo)' },
    { t: 'C', c1: [19.782, 8.711], c2: [20.448, 11.081], p: [20.448, 14.166], name: 'Zunanji lok n (desno)' },
    { t: 'L', p: [20.448, 20.452] },
    { t: 'Z' }
  ]
};

function toBezer(ctx, commands) {
  ctx.beginPath();
  for (let cmd of commands) {
    if (cmd.t === 'M') {
      ctx.moveTo(cmd.p[0], cmd.p[1]);
    } else if (cmd.t === 'L') {
      ctx.lineTo(cmd.p[0], cmd.p[1]);
    } else if (cmd.t === 'C') {
      ctx.bezierCurveTo(cmd.c1[0], cmd.c1[1], cmd.c2[0], cmd.c2[1], cmd.p[0], cmd.p[1]);
    } else if (cmd.t === 'Z') {
      ctx.closePath();
    }
  }
}

// Funkcija za izris logotipa na Canvas
function narisiLogotip(canvasId, size) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Skaliranje iz osnovnega prostora 24x24 na želeno velikost platna
  const scale = size / 24;
  ctx.scale(scale, scale);

  // 1. Modri zaobljeni kvadrat (badge)
  toBezer(ctx, DEFAULTS.badge);
  ctx.fillStyle = '#0a66c2';
  ctx.fill();

  // 2. Pika i (iDot)
  toBezer(ctx, DEFAULTS.iDot);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // 3. Steblo i (iStem)
  toBezer(ctx, DEFAULTS.iStem);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // 4. Črka n (nLetter)
  toBezer(ctx, DEFAULTS.nLetter);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
}

// Ob nalaganju strani izrišemo logotipe z metodo toBezer
document.addEventListener('DOMContentLoaded', () => {
  // Mali logotip v navigaciji (28px)
  narisiLogotip('nav-logo', 28);

  // Velik logotip v hero razdelku (320px)
  narisiLogotip('hero-logo', 320);
});
