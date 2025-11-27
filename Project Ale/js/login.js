// Sistema de autenticación simple (placeholder para backend real)
// En producción, esto debe conectarse a un backend seguro

// Usuarios de ejemplo (en producción, esto estaría en una base de datos)
const USERS = [
  {
    email: 'admin@cornersec.com',
    password: 'password123', // En producción, esto sería un hash
    name: 'Administrador',
    id: 1
  },
  {
    email: 'demo@cornersec.com',
    password: 'demo123',
    name: 'Usuario Demo',
    id: 2
  }
];

function initLogin() {
  const form = document.getElementById('login-form');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const submitBtn = document.getElementById('submit-btn');
  const errorBox = document.getElementById('login-error');
  const forgotPasswordLink = document.getElementById('forgot-password');

  if (!form) return;

  // Verificar si ya está logueado
  if (isLoggedIn()) {
    window.location.href = 'dashboard.html';
    return;
  }

  // Limpiar errores al escribir
  [emailInput, passwordInput].forEach(input => {
    input.addEventListener('input', () => {
      clearError(input.id);
      hideErrorBox();
    });
  });

  // Validación
  function validate() {
    let isValid = true;
    const errors = {};

    const email = emailInput.value.trim();
    if (!email) {
      errors.email = 'El email es requerido';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'El email no es válido';
      isValid = false;
    }

    const password = passwordInput.value;
    if (!password) {
      errors.password = 'La contraseña es requerida';
      isValid = false;
    }

    // Mostrar errores
    Object.keys(errors).forEach(key => {
      showError(key, errors[key]);
    });

    return isValid;
  }

  function showError(field, message) {
    const errorEl = document.getElementById(`${field}-error`);
    const input = document.getElementById(field);
    
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.style.display = 'block';
    }
    
    if (input) {
      input.classList.add('error');
    }
  }

  function clearError(field) {
    const errorEl = document.getElementById(`${field}-error`);
    const input = document.getElementById(field);
    
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.style.display = 'none';
    }
    
    if (input) {
      input.classList.remove('error');
    }
  }

  function showErrorBox(message) {
    if (errorBox) {
      errorBox.textContent = message;
      errorBox.style.display = 'block';
    }
  }

  function hideErrorBox() {
    if (errorBox) {
      errorBox.style.display = 'none';
    }
  }

  // Enviar formulario
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideErrorBox();

    if (!validate()) {
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Iniciando sesión...';

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Simular delay de red
    setTimeout(() => {
      // Buscar usuario
      const user = USERS.find(u => u.email === email && u.password === password);

      if (user) {
        // Login exitoso
        // En producción, aquí recibirías un token JWT del backend
        const sessionData = {
          email: user.email,
          name: user.name,
          id: user.id,
          loginTime: new Date().toISOString()
        };

        // Guardar sesión
        localStorage.setItem('user_session', JSON.stringify(sessionData));
        localStorage.setItem('isLoggedIn', 'true');

        // Redirigir al dashboard
        window.location.href = 'dashboard.html';
      } else {
        // Credenciales incorrectas
        showErrorBox('Email o contraseña incorrectos');
        passwordInput.value = '';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Iniciar sesión';
      }
    }, 800);
  });

  // Recuperar contraseña (placeholder)
  if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Funcionalidad de recuperación de contraseña en desarrollo.\n\nEn producción, esto enviaría un email con un enlace de recuperación.');
    });
  }
}

// Funciones de utilidad para verificar sesión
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
  document.addEventListener('DOMContentLoaded', initLogin);
} else {
  initLogin();
}


