let matrixEnabled = true;
let animationId = null;

function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  const toggle = document.getElementById('matrix-toggle');
  
  if (!canvas || !toggle) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
  const fontSize = 14;
  let columns = canvas.width / fontSize;
  const drops = [];

  for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -100;
  }

  function draw() {
    if (!matrixEnabled) return;

    ctx.fillStyle = 'rgba(11, 11, 11, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff7f';
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      ctx.fillText(text, x, y);

      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }

      drops[i]++;
    }
  }

  function animate() {
    draw();
    animationId = requestAnimationFrame(animate);
  }

  animate();

  toggle.addEventListener('click', () => {
    matrixEnabled = !matrixEnabled;
    toggle.textContent = matrixEnabled ? 'Matrix: ON' : 'Matrix: OFF';
    toggle.setAttribute('aria-label', matrixEnabled ? 'Desactivar efecto matrix' : 'Activar efecto matrix');
    
    if (!matrixEnabled) {
      ctx.fillStyle = 'rgba(11, 11, 11, 1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMatrix);
} else {
  initMatrix();
}

