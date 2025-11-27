// Dashboard functionality

function initDashboard() {
  // Verificar si está logueado
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
    return;
  }

  const userSession = getUserSession();
  if (!userSession) {
    window.location.href = 'login.html';
    return;
  }

  // Mostrar nombre de usuario
  const userNameEl = document.getElementById('user-name');
  if (userNameEl) {
    userNameEl.textContent = userSession.name || userSession.email;
  }

  // Botón de logout
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        logout();
      }
    });
  }

  // Cargar solicitudes de pentest
  loadPentestRequests();

  // Toggle 2FA
  const twoFactorToggle = document.getElementById('two-factor-toggle');
  const twoFactorNote = document.getElementById('two-factor-note');
  
  if (twoFactorToggle) {
    // Cargar estado guardado
    const saved2FA = localStorage.getItem('twoFactorEnabled');
    if (saved2FA === 'true') {
      twoFactorToggle.checked = true;
      if (twoFactorNote) twoFactorNote.style.display = 'block';
    }

    twoFactorToggle.addEventListener('change', (e) => {
      localStorage.setItem('twoFactorEnabled', e.target.checked);
      if (twoFactorNote) {
        twoFactorNote.style.display = e.target.checked ? 'block' : 'none';
      }
    });
  }
}

function loadPentestRequests() {
  const requestsList = document.getElementById('requests-list');
  if (!requestsList) return;

  try {
    const requests = JSON.parse(localStorage.getItem('pentest_requests') || '[]');
    
    if (requests.length === 0) {
      requestsList.innerHTML = `
        <div class="empty-state" style="text-align: center; padding: 3rem 2rem; color: var(--color-text-secondary); opacity: 0.8;">
          <p>No tienes solicitudes de pentest.</p>
          <a href="contacto.html" class="link" style="margin-top: 1rem; display: inline-block;">Solicitar un pentest →</a>
        </div>
      `;
      return;
    }

    // Mostrar solicitudes
    requestsList.innerHTML = requests.map(request => {
      const date = new Date(request.date).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      const alcancePreview = request.alcance.length > 100 
        ? request.alcance.substring(0, 100) + '...'
        : request.alcance;

      return `
        <div class="request-card" style="background-color: var(--color-bg); border: 1px solid rgba(0, 255, 127, 0.3); border-radius: 8px; padding: 1.5rem; margin-bottom: 1rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
            <h3 style="color: var(--color-text-primary); font-size: 1.2rem;">${getServiceTypeName(request.tipoServicio)}</h3>
            <span style="padding: 0.25rem 0.75rem; background-color: rgba(255, 193, 7, 0.2); color: #ffc107; border-radius: 4px; font-size: 0.85rem; font-weight: 600;">Pendiente</span>
          </div>
          <p style="color: var(--color-text-secondary); opacity: 0.7; font-size: 0.9rem; margin-bottom: 0.5rem;">Fecha: ${date}</p>
          <p style="color: var(--color-text-secondary); opacity: 0.9; line-height: 1.6;">Alcance: ${alcancePreview}</p>
        </div>
      `;
    }).join('');
  } catch (error) {
    console.error('Error loading requests:', error);
    requestsList.innerHTML = `
      <div class="empty-state" style="text-align: center; padding: 3rem 2rem; color: var(--color-text-secondary); opacity: 0.8;">
        <p>Error al cargar las solicitudes.</p>
      </div>
    `;
  }
}

function getServiceTypeName(type) {
  const names = {
    'pentest-web': 'Pentest Web',
    'pentest-infra': 'Pentest Infraestructura',
    'auditoria': 'Auditoría de Seguridad',
    'formacion': 'Formación',
    'otro': 'Otro'
  };
  return names[type] || type;
}

// Funciones de utilidad (importadas de login.js)
function isLoggedIn() {
  return localStorage.getItem('isLoggedIn') === 'true';
}

function getUserSession() {
  const session = localStorage.getItem('user_session');
  return session ? JSON.parse(session) : null;
}

function logout() {
  localStorage.removeItem('user_session');
  localStorage.removeItem('isLoggedIn');
  window.location.href = 'index.html';
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDashboard);
} else {
  initDashboard();
}


