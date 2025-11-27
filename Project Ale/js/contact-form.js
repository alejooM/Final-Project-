function initContactForm() {
  const form = document.getElementById('contact-form');
  const fileInput = document.getElementById('file');
  const fileName = document.getElementById('file-name');
  const modal = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');
  const modalButton = document.getElementById('modal-button');
  const submitBtn = document.getElementById('submit-btn');

  if (!form) return;

  // Manejar archivo
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        // Validar tipo
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (!allowedTypes.includes(file.type)) {
          showError('file', 'Solo se permiten archivos PDF o DOC/DOCX');
          fileInput.value = '';
          return;
        }

        // Validar tamaño (5MB)
        if (file.size > 5 * 1024 * 1024) {
          showError('file', 'El archivo no debe superar 5MB');
          fileInput.value = '';
          return;
        }

        clearError('file');
        fileName.textContent = `Archivo seleccionado: ${file.name}`;
      }
    });
  }

  // Validación
  function validate() {
    let isValid = true;
    const errors = {};

    const nombre = document.getElementById('nombre').value.trim();
    if (!nombre) {
      errors.nombre = 'El nombre es requerido';
      isValid = false;
    }

    const empresa = document.getElementById('empresa').value.trim();
    if (!empresa) {
      errors.empresa = 'La empresa es requerida';
      isValid = false;
    }

    const email = document.getElementById('email').value.trim();
    if (!email) {
      errors.email = 'El email es requerido';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'El email no es válido';
      isValid = false;
    }

    const tipoServicio = document.getElementById('tipoServicio').value;
    if (!tipoServicio) {
      errors.tipoServicio = 'Debes seleccionar un tipo de servicio';
      isValid = false;
    }

    const alcance = document.getElementById('alcance').value.trim();
    if (!alcance) {
      errors.alcance = 'Debes describir el alcance propuesto';
      isValid = false;
    }

    const autorizacion = document.getElementById('autorizacion').checked;
    if (!autorizacion) {
      errors.autorizacion = 'Debes confirmar que tienes autorización';
      isValid = false;
    }

    const terminos = document.getElementById('terminos').checked;
    if (!terminos) {
      errors.terminos = 'Debes aceptar los términos y condiciones';
      isValid = false;
    }

    // Mostrar errores
    Object.keys(errors).forEach(key => {
      showError(key, errors[key]);
    });

    // Limpiar errores de campos válidos
    Object.keys(errors).forEach(key => {
      const input = document.getElementById(key);
      if (input && !errors[key]) {
        clearError(key);
      }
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

  // Limpiar errores al escribir
  form.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('input', () => {
      clearError(input.id);
    });
  });

  // Enviar formulario
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    // Simular envío (en producción, esto iría al backend)
    setTimeout(() => {
      const formData = {
        nombre: document.getElementById('nombre').value,
        empresa: document.getElementById('empresa').value,
        email: document.getElementById('email').value,
        telefono: document.getElementById('telefono').value,
        tipoServicio: document.getElementById('tipoServicio').value,
        alcance: document.getElementById('alcance').value,
        fileName: fileInput.files[0]?.name || null,
        date: new Date().toISOString(),
      };

      // Guardar en localStorage (placeholder)
      try {
        const existing = localStorage.getItem('pentest_requests');
        const requests = existing ? JSON.parse(existing) : [];
        requests.push({
          ...formData,
          id: Date.now(),
        });
        localStorage.setItem('pentest_requests', JSON.stringify(requests));
      } catch (error) {
        console.error('Error saving request:', error);
      }

      // Mostrar modal
      modal.classList.add('show');
      form.reset();
      fileName.textContent = '';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Enviar solicitud';
    }, 1000);
  });

  // Cerrar modal
  function closeModal() {
    modal.classList.remove('show');
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalButton) {
    modalButton.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initContactForm);
} else {
  initContactForm();
}

