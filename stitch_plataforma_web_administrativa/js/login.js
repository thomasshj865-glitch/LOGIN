const loginForm = document.getElementById('login-form');
loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  window.location.href = 'dashboard.html';
});

const demoLoginButton = document.getElementById('demo-login');
demoLoginButton.addEventListener('click', () => {
  window.location.href = 'dashboard.html';
});

const toggleBtn = document.getElementById('toggle-password');
    const pwdInput = document.getElementById('login-password');
    const toggleIcon = document.getElementById('toggle-password-icon');
    toggleBtn.addEventListener('click', () => {
      const isPassword = pwdInput.type === 'password';
      pwdInput.type = isPassword ? 'text' : 'password';
      toggleIcon.textContent = isPassword ? 'visibility_off' : 'visibility';
      toggleBtn.setAttribute('aria-label', isPassword ? 'Ocultar contraseña' : 'Mostrar contraseña');
    });
