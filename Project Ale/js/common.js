// Funciones comunes para todas las páginas

function loadHeader() {
  return `
    <header class="header" role="banner">
      <div class="header-container">
        <a href="index.html" class="logo-link" aria-label="CornerSec - Inicio">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="CornerSec Logo">
            <path d="M20 5L8 10V20C8 26.5 14 32 20 35C26 32 32 26.5 32 20V10L20 5Z" stroke="#00ff7f" stroke-width="2" fill="none"/>
            <path d="M15 20L18 23L15 26M22 26H26" stroke="#00ff7f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="20" y="28" font-size="10" fill="#00ff7f" text-anchor="middle" font-family="monospace" font-weight="bold">CS</text>
          </svg>
        </a>
        
        <nav class="nav" role="navigation" aria-label="Navegación principal">
          <button class="menu-toggle" aria-expanded="false" aria-controls="main-menu" aria-label="Toggle menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
          
          <ul id="main-menu" class="menu">
            <li><a href="index.html">Home</a></li>
            <li><a href="cursos.html">Cursos</a></li>
            <li><a href="labs.html">Labs</a></li>
            <li><a href="servicios.html">Servicios</a></li>
            <li><a href="blog.html">Blog</a></li>
            <li><a href="contacto.html">Contacto</a></li>
            <li><a href="login.html" class="login-link">Login</a></li>
          </ul>
        </nav>
      </div>
    </header>
  `;
}

function loadFooter() {
  return `
    <footer class="footer" role="contentinfo">
      <div class="footer-container">
        <div class="footer-content">
          <div class="footer-brand">
            <h3>CornerSec</h3>
            <p>
              Formación y servicios de seguridad informática. Solo realizamos pruebas con autorización expresa.
            </p>
          </div>
          
          <div class="footer-links">
            <h4>Enlaces</h4>
            <ul>
              <li><a href="cursos.html">Cursos</a></li>
              <li><a href="servicios.html">Servicios</a></li>
              <li><a href="blog.html">Blog</a></li>
              <li><a href="politica-privacidad.html">Política de privacidad</a></li>
              <li><a href="aviso-legal.html">Aviso legal</a></li>
            </ul>
          </div>
          
          <div class="footer-contact">
            <h4>Contacto</h4>
            <ul>
              <li><a href="mailto:contacto@cornersec.com" aria-label="Email">contacto@cornersec.com</a></li>
              <li><a href="https://linkedin.com/company/cornersec" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn</a></li>
              <li><a href="https://t.me/cornersec" target="_blank" rel="noopener noreferrer" aria-label="Telegram">Telegram</a></li>
            </ul>
          </div>
        </div>
        
        <div class="footer-legal">
          <p>
            No realizamos actividades ilegales. Todos los servicios se realizan con contrato y alcance definido.
          </p>
          <p class="footer-copyright">
            © ${new Date().getFullYear()} CornerSec. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  `;
}

