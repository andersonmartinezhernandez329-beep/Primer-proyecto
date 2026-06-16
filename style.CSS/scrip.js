const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const togglePasswordButton = document.getElementById('togglePassword');
const messageDiv = document.getElementById('message');

// Lógica para alternar la visibilidad de la contraseña
togglePasswordButton.addEventListener('click', function () {
    const isPassword = passwordInput.getAttribute('type') === 'password';
    
    if (isPassword) {
        passwordInput.setAttribute('type', 'text');
        this.textContent = 'OCULTAR';
    } else {
        passwordInput.setAttribute('type', 'password');
        this.textContent = 'MOSTRAR';
    }
});

// Lógica para validar el formulario al presionar ingresar
loginForm.addEventListener('submit', function (event) {
    event.preventDefault(); // Evita que se recargue la página automáticamente

    const usernameValue = usernameInput.value.trim();
    const passwordValue = passwordInput.value;

    // Reiniciar los estados de los mensajes
    messageDiv.textContent = '';
    messageDiv.className = 'message';

    // Validación solicitada
    if (usernameValue === 'Anderson' && passwordValue === '1234') {
        messageDiv.textContent = '¡SÍ FUNCIONA! Acceso concedido.';
        messageDiv.classList.add('success');
    } else {
        messageDiv.textContent = 'Usuario o contraseña incorrectos. Inténtalo de nuevo.';
        messageDiv.classList.add('error');
    }
});