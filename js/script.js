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

const DELI_LOGOTIPA = [
  { key: 'badge', jeOzadje: true },
  { key: 'iDot', jeOzadje: false },
  { key: 'iStem', jeOzadje: false },
  { key: 'nLetter', jeOzadje: false }
];

function toBezer(ctx, commands) {
  ctx.beginPath();
  for (const cmd of commands) {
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

function narisiKontrolneTocke(ctx, commands) {
  let prev = [0, 0];
  for (const cmd of commands) {
    if (cmd.t === 'M' || cmd.t === 'L') {
      narisiTocko(ctx, cmd.p[0], cmd.p[1], '#e53935', 0.34);
      prev = cmd.p;
    } else if (cmd.t === 'C') {
      ctx.beginPath();
      ctx.moveTo(prev[0], prev[1]);
      ctx.lineTo(cmd.c1[0], cmd.c1[1]);
      ctx.moveTo(cmd.p[0], cmd.p[1]);
      ctx.lineTo(cmd.c2[0], cmd.c2[1]);
      ctx.strokeStyle = 'rgba(255, 193, 7, 0.9)';
      ctx.lineWidth = 0.14;
      ctx.stroke();

      narisiTocko(ctx, cmd.c1[0], cmd.c1[1], '#ffc107', 0.25);
      narisiTocko(ctx, cmd.c2[0], cmd.c2[1], '#ffc107', 0.25);
      narisiTocko(ctx, cmd.p[0], cmd.p[1], '#e53935', 0.34);
      prev = cmd.p;
    }
  }
}

function narisiTocko(ctx, x, y, barva, radij) {
  ctx.beginPath();
  ctx.arc(x, y, radij, 0, Math.PI * 2);
  ctx.fillStyle = barva;
  ctx.fill();
}

function narisiLogotip(canvasId, size, opcije = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const dpr = Math.max(window.devicePixelRatio || 1, 2);
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const barva = opcije.barva || '#0a66c2';
  const steviloDelov = opcije.steviloDelov ?? DELI_LOGOTIPA.length;
  const prikaziTocke = opcije.prikaziTocke || false;
  const samoObroba = opcije.samoObroba || false;

  ctx.clearRect(0, 0, size, size);
  ctx.save();

  const rob = opcije.rob ?? 0;
  const merilo = (size - rob * 2) / 24;
  ctx.translate(rob, rob);
  ctx.scale(merilo, merilo);

  for (let i = 0; i < steviloDelov; i++) {
    const del = DELI_LOGOTIPA[i];
    const ukazi = DEFAULTS[del.key];
    toBezer(ctx, ukazi);

    if (samoObroba) {
      ctx.strokeStyle = '#e53935';
      ctx.lineWidth = 0.35;
      ctx.stroke();
    } else {
      ctx.fillStyle = del.jeOzadje ? barva : '#ffffff';
      ctx.fill();
    }

    if (prikaziTocke) {
      narisiKontrolneTocke(ctx, ukazi);
    }
  }

  ctx.restore();
}

document.addEventListener('DOMContentLoaded', () => {
  const colorPicker = document.getElementById('color-picker');
  const showPoints = document.getElementById('show-points');
  const animateBtn = document.getElementById('animate-btn');
  const opacitySlider = document.getElementById('opacity-slider');
  const opacityValue = document.getElementById('opacity-value');
  const compareImg = document.getElementById('compare-img');
  const navBrand = document.querySelector('.brand');

  let trenutnaBarva = colorPicker.value;
  let animacijaTimer = null;

  if (navBrand) {
    navBrand.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          html: `
            <div class="li-modal-banner"></div>
            <div class="li-modal-body">
              <div class="li-modal-avatar">
                <canvas id="swal-logo"></canvas>
              </div>
              <h3 class="li-modal-name">Alen Trošt</h3>
              <p class="li-modal-role">Podatki o avtorju</p>
              <div class="li-modal-meta">
                <div><span>Avtor</span><strong>Alen Trošt</strong></div>
                <div><span>Razred</span><strong>4.RB</strong></div>
              </div>
            </div>
          `,
          showCloseButton: true,
          confirmButtonText: 'V redu',
          buttonsStyling: false,
          customClass: {
            popup: 'li-swal-popup',
            htmlContainer: 'li-swal-html',
            actions: 'li-swal-actions',
            confirmButton: 'li-swal-btn',
            closeButton: 'li-swal-close'
          },
          didOpen: () => {
            narisiLogotip('swal-logo', 44, { barva: trenutnaBarva });
          }
        });
      } else {
        alert('Avtor: Alen Trošt\nRazred: 4.RB');
      }
    });
  }

  function osveziVse() {
    narisiLogotip('nav-logo', 28, { barva: trenutnaBarva });
    narisiLogotip('footer-logo', 16, { barva: trenutnaBarva });
    narisiLogotip('hero-logo', 320, { barva: trenutnaBarva });
    narisiLogotip('showcase-canvas', 192, {
      barva: trenutnaBarva,
      rob: 6,
      prikaziTocke: showPoints.checked
    });
    narisiLogotip('compare-canvas', 180, { samoObroba: true });
  }

  colorPicker.addEventListener('input', (e) => {
    trenutnaBarva = e.target.value;
    osveziVse();
  });

  document.querySelectorAll('.swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      trenutnaBarva = btn.dataset.color;
      colorPicker.value = trenutnaBarva;
      osveziVse();
    });
  });

  showPoints.addEventListener('change', osveziVse);

  opacitySlider.addEventListener('input', (e) => {
    const val = e.target.value;
    compareImg.style.opacity = val / 100;
    opacityValue.textContent = `${val}%`;
  });

  animateBtn.addEventListener('click', () => {
    if (animacijaTimer) clearInterval(animacijaTimer);

    let korak = 1;
    animacijaTimer = setInterval(() => {
      narisiLogotip('showcase-canvas', 192, {
        barva: trenutnaBarva,
        rob: 6,
        steviloDelov: korak,
        prikaziTocke: showPoints.checked
      });
      korak++;
      if (korak > DELI_LOGOTIPA.length) {
        clearInterval(animacijaTimer);
        animacijaTimer = null;
      }
    }, 350);
  });

  osveziVse();
});
