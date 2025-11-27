function initTypewriter() {
  const element = document.getElementById('typewriter-content');
  if (!element) return;

  const text = 'Cursos prácticos — Laboratorios — Pentests autorizados';
  let index = 0;
  const speed = 80;

  function type() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index++;
      setTimeout(type, speed);
    }
  }

  type();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTypewriter);
} else {
  initTypewriter();
}

