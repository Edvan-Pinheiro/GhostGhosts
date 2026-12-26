/* ==========================================================================
   novo.edvan.org | App: GhostGhosts (Mini-Arcade Canvas 2D HiDPI)
   Nave defensiva contra invasao em pixel art com controles teclado e toque.
   ========================================================================== */

import { el, emitAppEvent, emitSfx, setupHiDPICanvas, prefersReducedMotion, safeHref } from './app-utils.js';

export function mount(root, { sandboxUrl } = {}) {
  const ac = new AbortController();
  const { signal } = ac;

  const canvas = el('canvas', {
    role: 'img',
    tabindex: '0',
    'aria-label': 'Mini-arcade GhostGhosts. Use as setas ou botoes para mover e atirar.',
    style: 'border-radius: var(--radius-sm); border: 1px solid rgba(255,255,255,0.16); display: block; touch-action: none;',
  });
  const { ctx, width, height } = setupHiDPICanvas(canvas, 480, 270);

  let shipX = width / 2;
  let score = 0;
  let lives = 3;
  let running = false;
  let rafId = 0;
  let bullets = [];
  let aliens = [];
  let wave = 1;
  let keys = { left: false, right: false };

  const hud = el('p', { class: 'meta-label', 'aria-live': 'polite' }, 'Pontos: 0 | Vidas: 3 | Onda: 1');
  const status = el('p', { class: 'muted mt-2' }, 'Clique em Iniciar missao e use setas + Espaco ou os botoes abaixo.');

  const spawnWave = () => {
    aliens = [];
    for (let r = 0; r < 2; r += 1) {
      for (let c = 0; c < 6; c += 1) {
        aliens.push({
          x: 64 + c * 68,
          y: 38 + r * 36,
          vx: (0.7 + wave * 0.2) * (r % 2 === 0 ? 1 : -1),
          alive: true,
        });
      }
    }
  };

  const drawFrame = () => {
    if (!ctx) return;
    ctx.fillStyle = '#050608';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = 'rgba(0, 136, 255, 0.14)';
    for (let i = 0; i < 18; i += 1) {
      ctx.fillRect((i * 73 + wave * 19) % width, (i * 41) % (height - 40), 2, 2);
    }

    // Nave do jogador
    ctx.fillStyle = '#0088FF';
    ctx.fillRect(shipX - 18, height - 28, 36, 10);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(shipX - 4, height - 35, 8, 8);

    // Disparos
    ctx.fillStyle = '#4DA8FF';
    bullets.forEach((b) => ctx.fillRect(b.x - 2, b.y - 8, 4, 10));

    // Inimigos GG
    aliens.forEach((a) => {
      if (!a.alive) return;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(a.x - 12, a.y - 9, 24, 16);
      ctx.fillStyle = '#050608';
      ctx.fillRect(a.x - 7, a.y - 4, 4, 4);
      ctx.fillRect(a.x + 3, a.y - 4, 4, 4);
      ctx.fillStyle = '#0088FF';
      ctx.fillRect(a.x - 10, a.y + 7, 6, 3);
      ctx.fillRect(a.x + 4, a.y + 7, 6, 3);
    });
  };

  const shoot = () => {
    if (!running || bullets.length >= 4) return;
    bullets.push({ x: shipX, y: height - 38 });
    emitSfx('click');
  };

  const step = () => {
    if (!running) return;
    if (keys.left) shipX = Math.max(24, shipX - 4.2);
    if (keys.right) shipX = Math.min(width - 24, shipX + 4.2);

    bullets = bullets.filter((b) => {
      b.y -= 6.5;
      return b.y > 0;
    });

    aliens.forEach((a) => {
      if (!a.alive) return;
      a.x += a.vx;
      if (a.x < 24 || a.x > width - 24) {
        a.vx *= -1;
        a.y += 14;
      }
      if (a.y >= height - 34) {
        a.alive = false;
        lives -= 1;
        emitSfx('error');
      }
      bullets.forEach((b) => {
        if (a.alive && Math.abs(b.x - a.x) < 15 && Math.abs(b.y - a.y) < 12) {
          a.alive = false;
          b.y = -99;
          score += 100;
          emitSfx('success');
        }
      });
    });

    if (lives <= 0) {
      running = false;
      hud.textContent = `Pontos: ${score} | Vidas: 0 | Fim de jogo`;
      status.textContent = 'Nave atingida. Clique em Reiniciar para jogar outra onda.';
      emitAppEvent('ghostghosts', 'gameover', score);
      drawFrame();
      return;
    }

    if (aliens.every((a) => !a.alive)) {
      wave += 1;
      spawnWave();
      emitAppEvent('ghostghosts', 'wave', wave);
    }

    hud.textContent = `Pontos: ${score} | Vidas: ${lives} | Onda: ${wave}`;
    drawFrame();
    if (!prefersReducedMotion()) {
      rafId = requestAnimationFrame(step);
    } else {
      running = false;
    }
  };

  const start = () => {
    if (running) return;
    if (lives <= 0) {
      score = 0;
      lives = 3;
      wave = 1;
      bullets = [];
      spawnWave();
    }
    running = true;
    status.textContent = 'Missao em andamento.';
    emitAppEvent('ghostghosts', 'start', wave);
    step();
    canvas.focus();
  };

  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); keys.left = true; }
    else if (e.key === 'ArrowRight') { e.preventDefault(); keys.right = true; }
    else if (e.key === ' ') { e.preventDefault(); shoot(); }
  }, { signal });
  canvas.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft') keys.left = false;
    else if (e.key === 'ArrowRight') keys.right = false;
  }, { signal });

  const btnLeft = el('button', { type: 'button', class: 'btn btn--secondary btn--sm', style: 'min-width:45px;min-height:45px;' }, 'Esq');
  const btnShoot = el('button', { type: 'button', class: 'btn btn--primary btn--sm', style: 'min-width:45px;min-height:45px;', onclick: shoot }, 'Disparar');
  const btnRight = el('button', { type: 'button', class: 'btn btn--secondary btn--sm', style: 'min-width:45px;min-height:45px;' }, 'Dir');
  const btnStart = el('button', { type: 'button', class: 'btn btn--primary btn--sm', style: 'min-width:45px;min-height:45px;', onclick: start }, 'Iniciar missao');

  btnLeft.addEventListener('pointerdown', () => { keys.left = true; }, { signal });
  btnLeft.addEventListener('pointerup', () => { keys.left = false; }, { signal });
  btnLeft.addEventListener('pointercancel', () => { keys.left = false; }, { signal });
  btnRight.addEventListener('pointerdown', () => { keys.right = true; }, { signal });
  btnRight.addEventListener('pointerup', () => { keys.right = false; }, { signal });
  btnRight.addEventListener('pointercancel', () => { keys.right = false; }, { signal });

  const ctrl = el('div', { class: 'btn-row mt-3' });
  ctrl.append(btnStart, btnLeft, btnShoot, btnRight);
  if (sandboxUrl) {
    ctrl.append(el('a', { class: 'btn btn--secondary btn--sm', href: safeHref(sandboxUrl), target: '_blank', rel: 'noopener noreferrer' }, 'Build original'));
  }

  const wrap = el('div', { class: 'app-stage-center' });
  wrap.append(hud, canvas, ctrl, status);
  root.replaceChildren(wrap);

  spawnWave();
  drawFrame();

  return () => {
    ac.abort();
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    root.replaceChildren();
  };
}
